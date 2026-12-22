(function () {
  "use strict";

  /**
   * Helper encoder Base64 UTF-8 aman untuk teks Bahasa Indonesia & simbol matematika.
   * Mencegah error dekode Base64 saat dibaca oleh decodeUtf8Base64() di index.html.
   */
  function _e(s) {
    return btoa(unescape(encodeURIComponent(String(s))));
  }

  window.LATIHAN_PASSAGES = window.LATIHAN_PASSAGES || {};
  window.LATIHAN_BANK = window.LATIHAN_BANK || {};

  /* ==========================================================================
     10 WACANA UTUH BERNOMOR KALIMAT — TAMPIL PERSISTEN VIA passage_id
  ========================================================================== */

  // Wacana L1-A (Adaptasi Teks 4 TO-1 Prosus Inten — Dehidrasi & Tubuh Manusia | No. 1–3)
  window.LATIHAN_PASSAGES["W2-PPU-L1-A"] = {
    title: "Wacana L1-A • Dehidrasi & Tubuh Manusia",
    html:
      "<p>(1) Kondisi dehidrasi dapat menyebabkan efek jangka panjang pada manusia. " +
      "(2) Tubuh manusia memerlukan air yang cukup setiap hari. " +
      "(3) Orang dewasa umumnya dianjurkan mengonsumsi delapan gelas berukuran 230 mililiter per hari. " +
      "(4) Bukan hanya dari air minum, manusia juga memperoleh asupan cairan melalui makanan. " +
      "(5) Tubuh manusia seperti wadah penampung air yang besar dan <strong>kompleks</strong>. " +
      "(6) Setiap hari, tubuh melakukan aktivitas yang membutuhkan energi dan mengeluarkan keringat <strong>sehingga</strong> cadangan cairan di dalamnya terus berkurang. " +
      "(7) Keseimbangan cairan ini sangat penting bagi kesehatan sistem peredaran darah.</p>"
  };

  // Wacana L1-B (Perpustakaan Sekolah Digital | No. 4–5)
  window.LATIHAN_PASSAGES["W2-PPU-L1-B"] = {
    title: "Wacana L1-B • Perpustakaan Sekolah Digital",
    html:
      "<p>(1) Perpustakaan sekolah masa kini tidak hanya menyediakan buku cetak, tetapi juga layanan koleksi digital. " +
      "(2) Para siswa dapat mengakses ribuan judul buku dari ruang baca yang nyaman. " +
      "(3) Misalnya seperti novel sejarah, ensiklopedia sains, atau majalah ilmiah remaja. " +
      "(4) Petugas perpustakaan juga menyediakan meja diskusi agar siswa dapat belajar kelompok dengan tertib. " +
      "(5) Layanan ini membuat minat baca pelajar meningkat setiap semester.</p>"
  };

  // Wacana L2-A (Adaptasi Teks 3 TO-1 Prosus Inten — Sekolah Ramah Anak | No. 7–9)
  window.LATIHAN_PASSAGES["W2-PPU-L2-A"] = {
    title: "Wacana L2-A • Sekolah Ramah Anak",
    html:
      "<p>(1) Apa itu sekolah ramah anak? " +
      "(2) Sekolah ramah anak merupakan institusi yang melindungi hak anak untuk memperoleh pendidikan, kesehatan, dan kesempatan bermain secara aman. " +
      "(3) Institusi ini secara sadar berupaya menjamin hak-hak anak dalam setiap aspek kehidupan secara terencana. " +
      "(4) <strong>Selain itu</strong>, sekolah ramah anak menyediakan pendidikan inklusif yang memperhatikan berbagai latar belakang dan kebutuhan setiap anak. " +
      "(5) Sekolah ini juga memberi dukungan bagi anak-anak berkebutuhan khusus serta menumbuhkan penghargaan terhadap perbedaan. " +
      "(6) Kurikulum di sekolah ramah anak harus relevan dengan tahap perkembangan siswa. " +
      "(7) Metode pembelajaran yang diterapkan juga harus mampu menarik perhatian anak.</p>"
  };

  // Wacana L2-B (Energi Surya di Pedesaan | No. 10–11)
  window.LATIHAN_PASSAGES["W2-PPU-L2-B"] = {
    title: "Wacana L2-B • Energi Surya di Pedesaan",
    html:
      "<p>(1) Pemanfaatan panel surya di desa-desa terpencil mulai menunjukkan dampak positif bagi warga. " +
      "(2) <strong>Perluasan</strong> jaringan listrik tenaga surya mempermudah anak-anak belajar pada malam hari. " +
      "(3) Para warga-warga desa sangat antusias sekali mengikuti pelatihan perawatan baterai panel surya. " +
      "(4) Pemerintah daerah berharap program ini dapat mengurangi ketergantungan pada generator berbahan bakar minyak. " +
      "(5) Biaya operasional listrik warga pun turun secara bertahap.</p>"
  };

  // Wacana L3-A (Teks 1 TO-1 Prosus Inten — Tempe & Hak Paten Rhizopus | No. 13–15)
  window.LATIHAN_PASSAGES["W2-PPU-L3-A"] = {
    title: "Wacana L3-A • Tempe & Hak Paten Rhizopus",
    html:
      "<p>(1) Tempe merupakan makanan khas Jawa yang terbuat dari fermentasi kedelai atau beberapa bahan lain yang menggunakan beberapa jenis kapang <em>Rhizopus</em>. " +
      "(2) Contohnya seperti <em>Rhizopus oligosporus</em>, <em>Rhizopus oryzae</em>, <em>Rhizopus stolonifer</em>, atau <em>Rhizopus arrhizus</em>. " +
      "(3) Pangan fermentasi ini secara umum dikenal sebagai &ldquo;ragi tempe&rdquo;. " +
      "(4) Tempe yang dipercaya sebagai pengganti daging dan banyak dikonsumsi masyarakat Indonesia ini telah mendunia. " +
      "(5) Akibatnya, saat ini tempe tidak hanya diproduksi di Indonesia, tetapi juga di banyak tempat di dunia.</p>" +
      "<p>(6) Berbagai penelitian dikembangkan di sejumlah negara, seperti Jerman, Jepang, dan Amerika Serikat. " +
      "(7) Indonesia juga sekarang berusaha mengembangkan galur (<em>strain</em>) unggul <em>Rhizopus</em> untuk menghasilkan tempe yang lebih cepat, berkualitas, atau memperbaiki kandungan gizi tempe. " +
      "(8) Beberapa pihak mulai membicarakan dampak dari kegiatan pengembangan galur tersebut. " +
      "(9) Kegiatan tersebut dapat mengancam keberadaan tempe sebagai bahan pangan milik umum. " +
      "(10) Galur-galur ragi tempe unggul dapat didaftarkan hak patennya <strong>sehingga</strong> penggunaannya dilindungi undang-undang (memerlukan lisensi dari pemegang hak paten). " +
      "(11) Bahkan, Jepang sudah mematenkan ragi jenis <em>Rhizopus</em>. " +
      "(12) Mereka mengeklaim yang menemukan ragi <em>Rhizopus oligosporus</em> terbaru adalah seorang Jepang bernama T. Yokotsuka.</p>"
  };

  // Wacana L3-B (Teks 2 TO-1 Prosus Inten — Manfaat Nitrogen | No. 16–17)
  window.LATIHAN_PASSAGES["W2-PPU-L3-B"] = {
    title: "Wacana L3-B • Manfaat Nitrogen",
    html:
      "<p>(1) Menurut buku <em>Ilmu Hara</em>, dikatakan bahwa manfaat nitrogen bagi tumbuhan adalah memperbaiki pertumbuhan vegetatif yang berpengaruh dalam pembentukan protein. " +
      "(2) Dalam bidang industri, nitrogen bermanfaat sebagai gas pendingin dalam pembuatan baja dan mencegah terjadinya deformasi. " +
      "(3) Gas nitrogen juga digunakan dalam produksi pupuk, pengolahan minyak dan gas, serta industri petrokimia. " +
      "(4) Nitrogen juga digunakan dalam teknologi pemrosesan semikonduktor untuk memproduksi <em>chip</em> komputer dan perangkat elektronik lainnya. " +
      "(5) Nitrogen juga unsur penting dalam udara yang kita hirup, dengan perbandingan 78% nitrogen : 21% oksigen. " +
      "(6) <strong>Pernapasan memerlukan oksigen pada manusia.</strong> " +
      "(7) Pada bidang medis, cairan pendingin nitrogen sering digunakan dalam mesin MRI dan penyimpanan sel-sel manusia untuk kebutuhan transplantasi.</p>"
  };

  // Wacana L4-A (Mikroplastik di Rantai Pangan Laut | No. 19–21)
  window.LATIHAN_PASSAGES["W2-PPU-L4-A"] = {
    title: "Wacana L4-A • Mikroplastik di Rantai Pangan Laut",
    html:
      "<p>(1) Pencemaran mikroplastik di perairan laut kini menjadi perhatian serius para peneliti lingkungan global. " +
      "(2) Partikel plastik berukuran kurang dari lima milimeter ini berasal dari serpihan limbah kemasan, serat pakaian sintetis, dan pecahan jaring ikan. " +
      "(3) Mikroplastik yang mengapung di permukaan laut kerap dikira makanan oleh plankton dan ikan kecil. " +
      "(4) Akibatnya, partikel tersebut berpindah ke tubuh biota laut berukuran lebih besar melalui rantai makanan. " +
      "(5) Untuk menekan laju pencemaran ini, pemerintah daerah berfokus pada <strong>pengurangan sampah plastik sekali pakai, memperbaiki sistem filtrasi limbah tekstil, dan edukasi masyarakat pesisir</strong>. " +
      "(6) Tanpa langkah terpadu, akumulasi mikroplastik di laut dikhawatirkan menurunkan kualitas pangan laut dalam jangka panjang. " +
      "(7) Meskipun penelitian mengenai dampak jangka panjang mikroplastik pada manusia masih terus berlangsung, prinsip kehati-hatian tetap harus diutamakan.</p>"
  };

  // Wacana L4-B (Revitalisasi Kota Tua & Ekonomi Kreatif | No. 22–23)
  window.LATIHAN_PASSAGES["W2-PPU-L4-B"] = {
    title: "Wacana L4-B • Revitalisasi Kota Tua & Ekonomi Kreatif",
    html:
      "<p>(1) Revitalisasi kawasan kota tua di berbagai daerah mulai mengubah gedung-gedung bersejarah yang lama terbengkalai menjadi pusat kegiatan kreatif. " +
      "(2) Arsitektur kolonial yang sebelumnya kusam kini dipugar tanpa mengubah struktur asli bangunannya. " +
      "(3) <strong>Pemugaran</strong> tersebut membuka ruang bagi pelaku seni, kedai kuliner lokal, dan pameran fotografi untuk berkembang. " +
      "(4) Selain menarik wisatawan mancanegara, kawasan ini juga menjadi ruang publik yang inklusif bagi warga kota. " +
      "(5) Namun, bagi para pengelola cagar budaya yang ingin menjaga keaslian situs sekaligus mendorong pertumbuhan ekonomi warga sekitar secara berkelanjutan. " +
      "(6) Oleh karena itu, penetapan tarif sewa ruang usaha yang terjangkau bagi pelaku UMKM setempat menjadi langkah strategis.</p>"
  };

  // Wacana L5-A (Bias Algoritma & Etika Kecerdasan Buatan di Sektor Publik | No. 25–27)
  window.LATIHAN_PASSAGES["W2-PPU-L5-A"] = {
    title: "Wacana L5-A • Bias Algoritma & Etika Kecerdasan Buatan di Sektor Publik",
    html:
      "<p>(1) Pemanfaatan algoritma kecerdasan buatan di berbagai layanan publik menjanjikan kecepatan pemrosesan data yang belum pernah terjadi sebelumnya. " +
      "(2) Pemerintah kota memanfaatkan sistem cerdas tersebut untuk memetakan wilayah rawan banjir secara akurat. " +
      "(3) Namun, sejumlah pakar etika digital mengingatkan bahwa algoritma tidak pernah benar-benar steril dari bias manusia. " +
      "(4) Data historis yang timpang akan memproduksi keputusan otomatis yang juga timpang terhadap kelompok masyarakat tertentu. " +
      "(5) Fenomena ini sering disebut sebagai <strong>cermin retak</strong> teknologi yang memantulkan prasangka sosial masa lalu ke masa depan. " +
      "(6) Oleh karena itu, audit algoritma secara independen menjadi syarat mutlak sebelum sebuah sistem diterapkan secara luas. " +
      "(7) Keterbukaan cara kerja sistem memungkinkan warga memahami dasar keputusan yang memengaruhi hidup mereka. " +
      "(8) Tanpa mekanisme pengawasan yang jelas, efisiensi digital justru berpotensi menggerus kepercayaan publik.</p>"
  };

  // Wacana L5-B (Transisi Energi Hidrogen Hijau & Ketahanan Industri | No. 28–29)
  window.LATIHAN_PASSAGES["W2-PPU-L5-B"] = {
    title: "Wacana L5-B • Transisi Energi Hidrogen Hijau & Ketahanan Industri",
    html:
      "<p>(1) Dekarbonisasi sektor industri berat seperti baja dan semen menghadapi kendala besar karena tidak seluruh proses pembakaran suhu tinggi dapat digantikan oleh listrik baterai secara langsung. " +
      "(2) Hidrogen hijau yang diproduksi melalui elektrolisis air bertenaga surya atau angin muncul sebagai kandidat bahan bakar alternatif bebas emisi. " +
      "(3) <strong>[...]</strong>, biaya produksi hidrogen hijau saat ini masih tiga kali lebih mahal dibandingkan hidrogen abu-abu yang berasal dari gas alam. " +
      "(4) Tantangan berikutnya terletak pada infrastruktur penyimpanan karena molekul hidrogen sangat ringan sehingga rentan bocor dari pipa konvensional. " +
      "(5) Meskipun menghadapi hambatan biaya dan logistik yang tinggi, sehingga banyak negara industri tetap mengucurkan insentif riset untuk menekan harga elektroliser dalam sepuluh tahun mendatang. " +
      "(6) Jika efisiensi produksi berhasil ditingkatkan, hidrogen hijau berpeluang menjadi tulang punggung transisi energi global.</p>"
  };

  /* ==========================================================================
     BANK SOAL W2_PPU — 30 BUTIR LENGKAP (6 SOAL x 5 LEVEL)
  ========================================================================== */
  window.LATIHAN_BANK["W2_PPU"] = {
    week_id: "W2",
    subtes: "PPU",
    subtes_name: "Pengetahuan dan Pemahaman Umum",
    levels: {
      /* ======================================================================
         LEVEL 1 — FONDASI SANGAT DASAR (No. 1 s.d. No. 6)
      ====================================================================== */
      1: [
        // No. 1 -> W2-PPU-L1-01
        {
          item_id: "W2-PPU-L1-01",
          level: 1,
          topik: "Semantik & Makna Kata",
          subtopik: "Antonim Kontekstual",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "W2-PPU-L1-A",
          source_label: "TO-1 Prosus Inten (PPU No. 17)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Sesuai dengan konteks dalam Wacana L1-A, kata <strong>kompleks</strong> pada kalimat (5) memiliki makna yang berlawanan dengan kata ...</p>",
              options: [
                { id: "OPT_A", html: "pelik" },
                { id: "OPT_B", html: "kuno" },
                { id: "OPT_C", html: "himpunan" },
                { id: "OPT_D", html: "kesatuan" },
                { id: "OPT_E", html: "sederhana" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pahami makna kata <em>kompleks</em> sesuai KBBI: <span class="text-red-600 font-bold">rumit, saling berhubungan, terdiri atas banyak unsur</span>.</li>' +
                  '<li>Lawan kata (antonim) langsung dari rumit/kompleks adalah <span class="text-red-600 font-bold">sederhana</span>.</li>' +
                  '<li>Hati-hati jebakan: kata &ldquo;pelik&rdquo; justru merupakan sinonim (persamaan makna) dari <em>kompleks</em>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 2 -> W2-PPU-L1-02
        {
          item_id: "W2-PPU-L1-02",
          level: 1,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Fungsi Konjungsi Intrakalimat",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "W2-PPU-L1-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 2)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Fungsi kata penghubung <strong>sehingga</strong> pada kalimat (6) Wacana L1-A adalah untuk menyatakan hubungan ...</p>",
              options: [
                { id: "OPT_A", html: "pertentangan" },
                { id: "OPT_B", html: "sebab" },
                { id: "OPT_C", html: "akibat" },
                { id: "OPT_D", html: "tujuan" },
                { id: "OPT_E", html: "perbandingan" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek dua klausa di kalimat (6): tubuh mengeluarkan keringat (sebab) $\\rightarrow$ <span class="text-red-600 font-bold">sehingga cadangan cairan terus berkurang (akibat)</span>.</li>' +
                  '<li>Kata penghubung <em>sehingga</em> selalu menandai hubungan <span class="text-red-600 font-bold">akibat</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 3 -> W2-PPU-L1-03
        {
          item_id: "W2-PPU-L1-03",
          level: 1,
          topik: "Morfologi",
          subtopik: "Makna Imbuhan per-an",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "W2-PPU-L1-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 10)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Bentuk <em>per-an</em> pada kata <strong>peredaran</strong> dalam kalimat (7) Wacana L1-A menyatakan makna proses atau hal beredar. Makna yang sama terdapat pada kata berimbuhan <em>per-an</em> dalam kalimat ...</p>",
              options: [
                { id: "OPT_A", html: "Kawasan perumahan di pinggir kota itu dilengkapi taman bermain yang luas." },
                { id: "OPT_B", html: "Rombongan pelajar beristirahat di perhentian bus sebelum melanjutkan perjalanan." },
                { id: "OPT_C", html: "Para pengrajin kayu memamerkan hasil karyanya di perkampungan budaya." },
                { id: "OPT_D", html: "Perubahan suhu secara mendadak sering memicu gangguan daya tahan tubuh." },
                { id: "OPT_E", html: "Petugas keamanan berjaga di dekat perbatasan kedua kabupaten tersebut." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kata <em>peredaran</em> bermakna <span class="text-red-600 font-bold">proses/hal beredar</span> (bukan nama tempat!).</li>' +
                  "<li>Cek makna tiap opsi: <em>perumahan, perhentian, perkampungan,</em> dan <em>perbatasan</em> semuanya bermakna tempat/wilayah.</li>" +
                  '<li>Hanya <span class="text-red-600 font-bold">perubahan</span> (<em>Perubahan suhu secara mendadak sering memicu gangguan daya tahan tubuh</em>) yang bermakna proses/hal berubah.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 4 -> W2-PPU-L1-04
        {
          item_id: "W2-PPU-L1-04",
          level: 1,
          topik: "Frasa & Sintaksis",
          subtopik: "Pola Makna Frasa Dasar",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "W2-PPU-L1-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kelompok kata dalam Wacana L1-B yang memiliki pola makna yang sama dengan <strong>buku tulis</strong> (benda yang digunakan untuk menulis) adalah ...</p>",
              options: [
                { id: "OPT_A", html: "buku cetak (kalimat 1)" },
                { id: "OPT_B", html: "koleksi digital (kalimat 1)" },
                { id: "OPT_C", html: "ruang baca (kalimat 2)" },
                { id: "OPT_D", html: "novel sejarah (kalimat 3)" },
                { id: "OPT_E", html: "minat baca (kalimat 5)" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Uji dengan kata penghubung &ldquo;untuk&rdquo;: <span class="text-red-600 font-bold">buku tulis = buku untuk menulis</span>.</li>' +
                  '<li>Uji opsi: buku cetak (yang dicetak), koleksi digital (berbentuk digital), <span class="text-red-600 font-bold">ruang baca = ruang untuk membaca</span>, novel sejarah (bertema sejarah), minat baca (minat untuk/terhadap membaca, bukan benda/tempat).</li>' +
                  '<li>Yang paling tepat pola maknanya adalah <span class="text-red-600 font-bold">ruang baca (kalimat 2)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 5 -> W2-PPU-L1-05 (shuffle: false karena opsi urut nomor kalimat)
        {
          item_id: "W2-PPU-L1-05",
          level: 1,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Kalimat Nonformal / Tidak Lengkap",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: false,
          passage_id: "W2-PPU-L1-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kalimat nonformal yang tidak memiliki unsur subjek dan predikat yang lengkap dalam Wacana L1-B terdapat pada ...</p>",
              options: [
                { id: "OPT_A", html: "kalimat (1)" },
                { id: "OPT_B", html: "kalimat (2)" },
                { id: "OPT_C", html: "kalimat (3)" },
                { id: "OPT_D", html: "kalimat (4)" },
                { id: "OPT_E", html: "kalimat (5)" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Perhatikan kalimat (3): <em>&ldquo;Misalnya seperti novel sejarah, ensiklopedia sains, atau majalah ilmiah remaja.&rdquo;</em></li>' +
                  '<li>Ada 2 cacat fatal: <span class="text-red-600 font-bold">tidak punya subjek &amp; predikat</span> (hanya rincian menggantung) dan memakai kata mubazir <span class="text-red-600 font-bold">&ldquo;Misalnya seperti&rdquo;</span>.</li>' +
                  '<li>Jadi kalimat nonformalnya adalah <span class="text-red-600 font-bold">kalimat (3) (Opsi C)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 6 -> W2-PPU-L1-06 (Bahasa Panda Mandiri — passage_id: "")
        {
          item_id: "W2-PPU-L1-06",
          level: 1,
          topik: "Bahasa Buatan",
          subtopik: "Bahasa Panda Dasar",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Dalam suatu bahasa buatan, diketahui terjemahan tiga kalimat berikut:</p>" +
                '<div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 my-2.5 space-y-1 text-sm">' +
                  '<p>&ldquo;Ani membaca buku&rdquo; = <strong>tu la mo</strong></p>' +
                  '<p>&ldquo;Budi menulis buku&rdquo; = <strong>si ke mo</strong></p>' +
                  '<p>&ldquo;Ani menulis surat&rdquo; = <strong>tu ke ra</strong></p>' +
                "</div>" +
                "<p>Bagaimana cara mengatakan &ldquo;Budi membaca surat&rdquo; dalam bahasa buatan tersebut?</p>",
              options: [
                { id: "OPT_A", html: "si la ra" },
                { id: "OPT_B", html: "tu la ra" },
                { id: "OPT_C", html: "si ke ra" },
                { id: "OPT_D", html: "si la mo" },
                { id: "OPT_E", html: "ra la si" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cocokkan kata yang muncul di dua kalimat: <span class="text-red-600 font-bold">buku = mo, Ani = tu, menulis = ke</span>.</li>' +
                  "<li>Dari sisa kata tiap kalimat: membaca = <em>la</em>, Budi = <em>si</em>, surat = <em>ra</em> (urutan persis S&ndash;P&ndash;O).</li>" +
                  '<li>Gabungkan &ldquo;Budi membaca surat&rdquo; $\\rightarrow$ <span class="text-red-600 font-bold">si la ra</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 2 — PENGUATAN DASAR (No. 7 s.d. No. 12)
      ====================================================================== */
      2: [
        // No. 7 -> W2-PPU-L2-01
        {
          item_id: "W2-PPU-L2-01",
          level: 2,
          topik: "Semantik & Makna Kata",
          subtopik: "Kelompok Kata Berpasangan Tetap",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "W2-PPU-L2-A",
          source_label: "TO-1 Prosus Inten (PPU No. 11)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kelompok kata yang merupakan <strong>pasangan tetap</strong> (tidak dapat dipisahkan atau diubah susunannya tanpa merusak makna utuhnya) dalam Wacana L2-A adalah ...</p>",
              options: [
                { id: "OPT_A", html: "kesempatan bermain (kalimat 2)" },
                { id: "OPT_B", html: "aspek kehidupan (kalimat 3)" },
                { id: "OPT_C", html: "latar belakang (kalimat 4)" },
                { id: "OPT_D", html: "tahap perkembangan (kalimat 6)" },
                { id: "OPT_E", html: "perhatian anak (kalimat 7)" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari gabungan kata yang membentuk satu kesatuan makna tetap (<span class="text-red-600 font-bold">idiomatis/kolokasi baku</span>) yang tidak bisa disisipi kata lain di tengahnya.</li>' +
                  '<li><span class="text-red-600 font-bold">latar belakang</span> (asal-usul/kondisi dasar) tidak bisa diubah menjadi &ldquo;latar yang belakang&rdquo; atau &ldquo;belakang latar&rdquo;, berbeda dengan &ldquo;kesempatan untuk bermain&rdquo; atau &ldquo;perhatian milik anak&rdquo;.</li>' +
                  '<li>Jadi pasangan tetapnya adalah <span class="text-red-600 font-bold">latar belakang (kalimat 4)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 8 -> W2-PPU-L2-02
        {
          item_id: "W2-PPU-L2-02",
          level: 2,
          topik: "Semantik & Makna Kata",
          subtopik: "Hipernim (Makna Lebih Luas)",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "W2-PPU-L2-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 14)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kata di dalam Wacana L2-A yang memiliki cakupan makna lebih luas (<strong>hipernim</strong>) daripada kata <em>sekolah</em> adalah ...</p>",
              options: [
                { id: "OPT_A", html: "institusi (kalimat 2)" },
                { id: "OPT_B", html: "kurikulum (kalimat 6)" },
                { id: "OPT_C", html: "metode (kalimat 7)" },
                { id: "OPT_D", html: "siswa (kalimat 6)" },
                { id: "OPT_E", html: "kesehatan (kalimat 2)" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat konsep <span class="text-red-600 font-bold">hipernim</span> (kata umum yang memayungi kata khusus).</li>' +
                  "<li>Kalimat (2) langsung memberi petunjuk definisi: <em>&ldquo;Sekolah ramah anak merupakan institusi...&rdquo;</em></li>" +
                  '<li><span class="text-red-600 font-bold">Institusi</span> mencakup sekolah, universitas, rumah sakit, maupun lembaga pemerintahan $\\rightarrow$ cakupannya paling luas.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 9 -> W2-PPU-L2-03
        {
          item_id: "W2-PPU-L2-03",
          level: 2,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Fungsi Konjungsi Antarkalimat",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "W2-PPU-L2-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 5)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Penggunaan ungkapan penghubung <strong>Selain itu</strong> pada awal kalimat (4) Wacana L2-A berfungsi untuk ...</p>",
              options: [
                { id: "OPT_A", html: "mempertentangkan isi kalimat (3) dan kalimat (4)" },
                { id: "OPT_B", html: "menyimpulkan seluruh gagasan dari kalimat (1) hingga (3)" },
                { id: "OPT_C", html: "menambahkan informasi lain yang sejajar dengan upaya pada kalimat (3)" },
                { id: "OPT_D", html: "menyatakan alasan di balik jaminan hak anak pada kalimat (3)" },
                { id: "OPT_E", html: "memberikan contoh khusus mengenai kurikulum pada kalimat (6)" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kata sambung antarkalimat &ldquo;Selain itu&rdquo; adalah <span class="text-red-600 font-bold">konjungsi aditif (penambahan)</span>.</li>' +
                  '<li>Kalimat (3) menjelaskan jaminan hak anak, lalu kalimat (4) <span class="text-red-600 font-bold">menambahkan informasi lain yang sejajar dengan upaya pada kalimat (3)</span> (menyediakan pendidikan inklusif).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 10 -> W2-PPU-L2-04
        {
          item_id: "W2-PPU-L2-04",
          level: 2,
          topik: "Morfologi",
          subtopik: "Makna Imbuhan per-an",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "W2-PPU-L2-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 10)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Imbuhan <em>per-an</em> pada kata <strong>perluasan</strong> (kalimat 2 Wacana L2-B) memiliki makna yang sama dengan imbuhan <em>per-an</em> pada kata ...</p>",
              options: [
                { id: "OPT_A", html: "perkebunan teh di lereng gunung" },
                { id: "OPT_B", html: "persimpangan jalan di pusat kota" },
                { id: "OPT_C", html: "perbaikan saluran irigasi desa" },
                { id: "OPT_D", html: "pertokoan modern di dekat stasiun" },
                { id: "OPT_E", html: "perairan dangkal di selatan pulau" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><em>Perluasan</em> berasal dari kata sifat <em>luas</em> $\\rightarrow$ bermakna <span class="text-red-600 font-bold">proses/perbuatan membuat jadi luas</span>.</li>' +
                  "<li><em>Perkebunan, persimpangan, pertokoan,</em> dan <em>perairan</em> semuanya bermakna tempat/kawasan.</li>" +
                  '<li>Hanya <span class="text-red-600 font-bold">perbaikan saluran irigasi desa</span> yang bermakna proses/perbuatan membuat jadi baik.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 11 -> W2-PPU-L2-05
        {
          item_id: "W2-PPU-L2-05",
          level: 2,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Perbaikan Pleonasme Kalimat",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "W2-PPU-L2-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kalimat (3) pada Wacana L2-B tidak efektif karena mengandung kata bermakna ganda (pleonasme). Perbaikan yang paling efektif untuk kalimat (3) adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Warga-warga desa sangat antusias sekali mengikuti pelatihan perawatan baterai panel surya." },
                { id: "OPT_B", html: "Para warga desa sangat antusias sekali mengikuti pelatihan perawatan baterai panel surya." },
                { id: "OPT_C", html: "Para warga desa sangat antusias mengikuti pelatihan perawatan baterai panel surya." },
                { id: "OPT_D", html: "Para warga-warga desa antusias mengikuti pelatihan perawatan baterai panel surya." },
                { id: "OPT_E", html: "Warga desa amat sangat antusias sekali mengikuti pelatihan perawatan baterai panel surya." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Temukan 2 pemborosan ganda (pleonasme) di kalimat (3): <span class="text-red-600 font-bold">&ldquo;Para warga-warga&rdquo;</span> (jamak ganda) dan <span class="text-red-600 font-bold">&ldquo;sangat antusias sekali&rdquo;</span> (penegas ganda).</li>' +
                  '<li>Cukup pilih salah satu di tiap pasang: <span class="text-red-600 font-bold">&ldquo;Para warga desa sangat antusias mengikuti pelatihan perawatan baterai panel surya.&rdquo;</span></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 12 -> W2-PPU-L2-06 (Bahasa Panda Mandiri — passage_id: "")
        {
          item_id: "W2-PPU-L2-06",
          level: 2,
          topik: "Bahasa Buatan",
          subtopik: "Bahasa Panda Pola Frasa Terbalik",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan kamus frasa bahasa buatan berikut:</p>" +
                '<div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 my-2.5 space-y-1 text-sm">' +
                  '<p>&ldquo;rumah biru&rdquo; = <strong>kora bimu</strong></p>' +
                  '<p>&ldquo;pintu biru&rdquo; = <strong>kora lino</strong></p>' +
                  '<p>&ldquo;rumah besar&rdquo; = <strong>tasa bimu</strong></p>' +
                "</div>" +
                "<p>Berdasarkan pola urutan bahasa buatan tersebut, terjemahan yang tepat untuk &ldquo;pintu besar&rdquo; adalah ...</p>",
              options: [
                { id: "OPT_A", html: "lino tasa" },
                { id: "OPT_B", html: "tasa lino" },
                { id: "OPT_C", html: "bimu lino" },
                { id: "OPT_D", html: "kora tasa" },
                { id: "OPT_E", html: "tasa kora" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Bandingkan baris 1 &amp; 2: kata sama adalah <em>biru = kora</em> (diletakkan di DEPAN!). Jadi polanya <span class="text-red-600 font-bold">Sifat + Benda</span> (terbalik dari bahasa Indonesia).</li>' +
                  "<li>Identifikasi sisa kata: rumah = <em>bimu</em>, pintu = <em>lino</em>, besar = <em>tasa</em>.</li>" +
                  '<li>Susun &ldquo;pintu besar&rdquo; dengan pola Sifat + Benda $\\rightarrow$ <span class="text-red-600 font-bold">tasa lino</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 3 — STANDAR MENENGAH UTBK / SOAL ACUAN UTAMA (No. 13 s.d. No. 18)
      ====================================================================== */
      3: [
        // No. 13 -> W2-PPU-L3-01
        {
          item_id: "W2-PPU-L3-01",
          level: 3,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Fungsi Konjungsi",
          format: "PG_5",
          t_min: 10,
          t_soft: 55,
          shuffle: true,
          passage_id: "W2-PPU-L3-A",
          source_label: "TO-1 Prosus Inten (PPU No. 2)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Tujuan penggunaan kata <strong>sehingga</strong> pada kalimat (10) Wacana L3-A adalah ...</p>",
              options: [
                { id: "OPT_A", html: "menguraikan sebab." },
                { id: "OPT_B", html: "perluasan tujuan." },
                { id: "OPT_C", html: "menjelaskan akibat." },
                { id: "OPT_D", html: "menggambarkan ungkapan." },
                { id: "OPT_E", html: "menguatkan pernyataan." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Baca kalimat (10): galur unggul didaftarkan hak patennya (sebab) $\\rightarrow$ sehingga penggunaannya dilindungi undang-undang (akibat).</li>" +
                  '<li>Konjungsi <em>sehingga</em> merupakan penanda hubungan kausalitas yang bertugas <span class="text-red-600 font-bold">menjelaskan akibat</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 14 -> W2-PPU-L3-02
        {
          item_id: "W2-PPU-L3-02",
          level: 3,
          topik: "Frasa & Sintaksis",
          subtopik: "Pola Makna Frasa",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W2-PPU-L3-A",
          source_label: "TO-1 Prosus Inten (PPU No. 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kelompok kata dalam Wacana L3-A yang memiliki pola makna yang sama dengan <strong>gerobak dorong</strong> adalah ...</p>",
              options: [
                { id: "OPT_A", html: "makanan khas (kalimat 1)." },
                { id: "OPT_B", html: "pangan fermentasi (kalimat 3)." },
                { id: "OPT_C", html: "masyarakat Indonesia (kalimat 4)." },
                { id: "OPT_D", html: "pengganti daging (kalimat 4)." },
                { id: "OPT_E", html: "kandungan gizi (kalimat 7)." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Bedah pola makna <em>gerobak dorong</em>: <span class="text-red-600 font-bold">benda (Inti) + cara/proses perlakuan pasif (Atribut)</span> $\\rightarrow$ gerobak yang didorong.</li>' +
                  '<li>Cocokkan dengan 5 opsi: makanan khas (sifat), <span class="text-red-600 font-bold">pangan fermentasi = pangan yang difermentasi</span>, masyarakat Indonesia (asal), pengganti daging (objek), kandungan gizi (isi).</li>' +
                  '<li>Jadi pola makna yang persis sama adalah <span class="text-red-600 font-bold">pangan fermentasi (kalimat 3)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 15 -> W2-PPU-L3-03 (shuffle: false karena opsi urut nomor kalimat)
        {
          item_id: "W2-PPU-L3-03",
          level: 3,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Identifikasi Kalimat Nonformal",
          format: "PG_5",
          t_min: 10,
          t_soft: 55,
          shuffle: false,
          passage_id: "W2-PPU-L3-A",
          source_label: "TO-1 Prosus Inten (PPU No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kalimat nonformal pada paragraf pertama Wacana L3-A terdapat pada ...</p>",
              options: [
                { id: "OPT_A", html: "kalimat (1)." },
                { id: "OPT_B", html: "kalimat (2)." },
                { id: "OPT_C", html: "kalimat (3)." },
                { id: "OPT_D", html: "kalimat (4)." },
                { id: "OPT_E", html: "kalimat (5)." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek kelengkapan Subjek&ndash;Predikat (S&ndash;P) dan kebakuan kata pada kalimat (1)&ndash;(5).</li>" +
                  '<li>Kalimat (2) berbunyi <em>&ldquo;Contohnya seperti Rhizopus oligosporus, ...&rdquo;</em>: <span class="text-red-600 font-bold">tidak memiliki predikat</span> (kalimat tidak lengkap/fragmen) sekaligus boros memakai <span class="text-red-600 font-bold">&ldquo;Contohnya seperti&rdquo;</span>.</li>' +
                  '<li>Jadi kalimat nonformalnya adalah <span class="text-red-600 font-bold">kalimat (2) (Opsi B)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 16 -> W2-PPU-L3-04
        {
          item_id: "W2-PPU-L3-04",
          level: 3,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Penyempurnaan Ungkapan Kalimat",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W2-PPU-L3-B",
          source_label: "TO-1 Prosus Inten (PPU No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Ungkapan &ldquo;<em>Pernapasan memerlukan oksigen pada manusia</em>&rdquo; pada kalimat (6) Wacana L3-B dapat disempurnakan menjadi ...</p>",
              options: [
                { id: "OPT_A", html: "Pernapasan pada manusia memerlukan oksigen untuk pernapasan." },
                { id: "OPT_B", html: "Oksigen diperlukan pada manusia dalam proses pernapasan." },
                { id: "OPT_C", html: "Pada manusia, proses pernapasan memerlukan oksigen." },
                { id: "OPT_D", html: "Manusia memerlukan oksigen untuk proses pernapasan." },
                { id: "OPT_E", html: "Dalam proses pernapasan, diperlukan oksigen pada manusia." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari subjek pelaku yang logis: yang &ldquo;memerlukan oksigen&rdquo; secara logis adalah <span class="text-red-600 font-bold">manusia</span>, bukan &ldquo;pernapasan&rdquo;!</li>' +
                  '<li>Cek kelemahan pengecoh: pengulangan kata &ldquo;pernapasan&rdquo; dua kali merupakan pleonasme, serta penggunaan &ldquo;diperlukan <em>pada</em> manusia&rdquo; salah preposisi (seharusnya <em>oleh</em> manusia).</li>' +
                  '<li>Kalimat paling jelas, lugas, dan berstruktur S&ndash;P&ndash;O&ndash;K sempurna adalah <span class="text-red-600 font-bold">Manusia memerlukan oksigen untuk proses pernapasan</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 17 -> W2-PPU-L3-05
        {
          item_id: "W2-PPU-L3-05",
          level: 3,
          topik: "Morfologi",
          subtopik: "Makna Imbuhan per-an",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W2-PPU-L3-B",
          source_label: "TO-1 Prosus Inten (PPU No. 10)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Bentuk <em>per-an</em> pada kata <strong>pernapasan</strong> dalam kalimat (6) Wacana L3-B mempunyai makna yang sama dengan bentuk <em>per-an</em> pada kalimat ...</p>",
              options: [
                { id: "OPT_A", html: "Perkampungan Betawi memiliki akar sejarah yang panjang yang berhubungan langsung dengan kehidupan masyarakatnya." },
                { id: "OPT_B", html: "Akan ada pergeseran anggota kabinet dalam periode kedua pemerintahan Presiden Prabowo." },
                { id: "OPT_C", html: "Angkutan pengumpan merupakan layanan angkutan umum yang melayani titik perhentian di luar jaringan jalur BRT Trans-Jakarta." },
                { id: "OPT_D", html: "Peristirahatan terakhir raja dan bangsawan Mataram Islam berada di wilayah Imogiri, Daerah Istimewa Yogyakarta." },
                { id: "OPT_E", html: "Ikan segar ditawarkan di pelelangan ikan Jakarta yang sudah modern sehingga membuat nyaman pengunjung." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kata <em>pernapasan</em> bermakna <span class="text-red-600 font-bold">hal/proses bernapas</span> (kata kerja <em>bernapas</em> $\\rightarrow$ nomina proses).</li>' +
                  "<li>Eliminasi cepat yang bermakna tempat: <em>perkampungan, perhentian, peristirahatan,</em> dan <em>pelelangan</em> (bahkan imbuhannya <em>pe-an</em> tempat).</li>" +
                  '<li>Hanya <span class="text-red-600 font-bold">pergeseran</span> (<em>Akan ada pergeseran anggota kabinet...</em>) yang bermakna proses/hal bergeser.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 18 -> W2-PPU-L3-06 (Bahasa Panda Mandiri — passage_id: "")
        {
          item_id: "W2-PPU-L3-06",
          level: 3,
          topik: "Bahasa Buatan",
          subtopik: "Analisis Pola Bahasa Panda",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PPU No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan data terjemahan bahasa buatan berikut!</p>" +
                '<div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 my-2.5 space-y-1 text-sm">' +
                  '<p>&ldquo;Kami belajar soal PBM&rdquo; $\\rightarrow$ &ldquo;<strong>Wo pashi berde ka te</strong>&rdquo;</p>' +
                  '<p>&ldquo;Mereka berdiskusi soal PPU&rdquo; $\\rightarrow$ &ldquo;<strong>Le haride saar ka re</strong>&rdquo;</p>' +
                  '<p>&ldquo;Apakah kami berdiskusi soal PBM?&rdquo; $\\rightarrow$ &ldquo;<strong>Wo ka pashi saar re?</strong>&rdquo;</p>' +
                "</div>" +
                "<p>Bagaimana mengatakan &ldquo;Apakah mereka belajar soal PPU?&rdquo; dengan bahasa tersebut?</p>",
              options: [
                { id: "OPT_A", html: "Le ka haride berde te?" },
                { id: "OPT_B", html: "Le ka pashi berde te?" },
                { id: "OPT_C", html: "Wo ka haride berde re?" },
                { id: "OPT_D", html: "Wo ka pashi saar re?" },
                { id: "OPT_E", html: "Le ka haride berde re?" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Petakan tiap unsur dari kalimat 1 &amp; 2: Kami = <em>Wo</em>, Mereka = <em>Le</em>, soal PBM = <em>pashi</em>, soal PPU = <em>haride</em>, belajar = <em>berde ... te</em>, berdiskusi = <em>saar ... re</em>.</li>" +
                  '<li>Cek trik kalimat tanya di kalimat 3: <span class="text-red-600 font-bold">partikel <em>ka</em> pindah dari posisi ke-4 ke posisi ke-2</span> (tepat setelah subjek)!</li>' +
                  '<li>Susun &ldquo;Apakah mereka belajar soal PPU?&rdquo;: Subjek (<em>Le</em>) + <em>ka</em> + Objek (<em>haride</em>) + Predikat (<em>berde</em>) + Akhiran (<em>te</em>) $\\rightarrow$ <span class="text-red-600 font-bold">Le ka haride berde te?</span></li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 4 — PENALARAN TINGGI / HOTS (No. 19 s.d. No. 24)
      ====================================================================== */
      4: [
        // No. 19 -> W2-PPU-L4-01
        {
          item_id: "W2-PPU-L4-01",
          level: 4,
          topik: "Frasa & Sintaksis",
          subtopik: "Kesejajaran (Paralelisme) Bentuk Kata",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: true,
          passage_id: "W2-PPU-L4-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 9)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Frasa bercetak tebal pada kalimat (5) Wacana L4-A belum memiliki kesejajaran bentuk kata. Perbaikan yang paling tepat adalah ...</p>",
              options: [
                { id: "OPT_A", html: "pengurangan sampah plastik sekali pakai, perbaikan sistem filtrasi limbah tekstil, dan edukasi masyarakat pesisir" },
                { id: "OPT_B", html: "mengurangi sampah plastik sekali pakai, perbaikan sistem filtrasi limbah tekstil, dan mengedukasi masyarakat pesisir" },
                { id: "OPT_C", html: "pengurangan sampah plastik sekali pakai, memperbaiki sistem filtrasi limbah tekstil, dan pengedukasian masyarakat pesisir" },
                { id: "OPT_D", html: "mengurangi sampah plastik sekali pakai, memperbaiki sistem filtrasi limbah tekstil, dan edukasi masyarakat pesisir" },
                { id: "OPT_E", html: "kurangi sampah plastik sekali pakai, perbaikan sistem filtrasi limbah tekstil, dan edukasi masyarakat pesisir" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Perhatikan kata depan sebelum rincian: &ldquo;berfokus pada...&rdquo; $\\rightarrow$ setelah preposisi <em>pada</em>, seluruh unsur rincian harus sejajar berbentuk <span class="text-red-600 font-bold">nomina (kata benda)</span>!</li>' +
                  "<li>Di teks asli, unsur ke-2 masih berbentuk verba (<em>memperbaiki</em>), sedangkan unsur ke-1 (<em>pengurangan</em>) dan ke-3 (<em>edukasi</em>) sudah nomina.</li>" +
                  '<li>Ubah <em>memperbaiki</em> $\\rightarrow$ <span class="text-red-600 font-bold">perbaikan</span> agar ketiganya paralel nomina semua: <span class="text-red-600 font-bold">pengurangan sampah plastik sekali pakai, perbaikan sistem filtrasi limbah tekstil, dan edukasi masyarakat pesisir</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 20 -> W2-PPU-L4-02 (Redaksi QC Bersih & Langsung)
        {
          item_id: "W2-PPU-L4-02",
          level: 4,
          topik: "Frasa & Sintaksis",
          subtopik: "Pola Makna Frasa",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "W2-PPU-L4-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Manakah kelompok kata dalam Wacana L4-A yang memiliki pola makna yang sama dengan frasa <strong>pecahan kaca</strong> (bagian/potongan yang berasal dari benda asalnya)?</p>",
              options: [
                { id: "OPT_A", html: "perairan laut (kalimat 1)" },
                { id: "OPT_B", html: "pakaian sintetis (kalimat 2)" },
                { id: "OPT_C", html: "serpihan limbah (kalimat 2)" },
                { id: "OPT_D", html: "ikan kecil (kalimat 3)" },
                { id: "OPT_E", html: "jangka panjang (kalimat 6)" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Bedah pola makna acuan <em>pecahan kaca</em>: <span class="text-red-600 font-bold">bentuk hasil pecah/bagian kecil + benda asalnya</span> (pecahan dari kaca).</li>' +
                  '<li>Cek opsi: perairan laut (lokasi), pakaian sintetis (bahan/sifat), <span class="text-red-600 font-bold">serpihan limbah = serpihan dari limbah</span>, ikan kecil (ukuran), jangka panjang (durasi).</li>' +
                  '<li>Pola makna paling persis sejajar adalah <span class="text-red-600 font-bold">serpihan limbah (kalimat 2)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 21 -> W2-PPU-L4-03 (PGK_TABEL 4 Baris Benar/Salah)
        {
          item_id: "W2-PPU-L4-03",
          level: 4,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Evaluasi Analisis Kebahasaan",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 90,
          shuffle: true,
          passage_id: "W2-PPU-L4-A",
          source_label: "Pengembangan HOTS PPU SNBT",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Tentukan apakah setiap pernyataan analisis kebahasaan mengenai Wacana L4-A berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Kata <em>Akibatnya</em> pada kalimat (4) merupakan konjungsi antarkalimat yang menyatakan konsekuensi dari kalimat (3)."
                },
                {
                  id: "R2",
                  html: "Kata <em>sintetis</em> pada kalimat (2) bermakna sama (bersinonim) dengan kata <em>alami</em>."
                },
                {
                  id: "R3",
                  html: "Bentuk <em>pe-an</em> pada kata <em>pencemaran</em> (kalimat 1) bermakna proses mencemari, sejajar dengan kata <em>penurunan</em>."
                },
                {
                  id: "R4",
                  html: "Kalimat (7) menunjukkan hubungan konsesif (pengakuan suatu kenyataan yang tidak menghalangi hal utama)."
                }
              ],
              ansB64: _e("1B-2S-3B-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> <em>Akibatnya</em> menghubungkan sebab di kalimat (3) dengan konsekuensi di kalimat (4).</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Salah</span>):</strong> <em>Sintetis</em> berarti buatan/tiruan, jadi merupakan <span class="text-red-600 font-bold">antonim (lawan kata)</span> dari <em>alami</em>!</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> <em>Pencemaran</em> dan <em>penurunan</em> sama-sama menyatakan proses/perbuatan.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Konjungsi &ldquo;Meskipun..., tetap...&rdquo; adalah penanda khas hubungan konsesif.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 22 -> W2-PPU-L4-04
        {
          item_id: "W2-PPU-L4-04",
          level: 4,
          topik: "Morfologi",
          subtopik: "Makna Imbuhan pe-an (Proses vs Hasil vs Tempat)",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: true,
          passage_id: "W2-PPU-L4-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 10)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Makna imbuhan <em>pe-an</em> pada kata <strong>pemugaran</strong> (kalimat 3 Wacana L4-B) <strong>berbeda</strong> dengan makna imbuhan <em>pe-an</em> pada kata ...</p>",
              options: [
                { id: "OPT_A", html: "penetapan tarif sewa (kalimat 6)" },
                { id: "OPT_B", html: "pemulihan ekosistem terumbu karang" },
                { id: "OPT_C", html: "pemukiman warga di bantaran sungai" },
                { id: "OPT_D", html: "pembangunan jalur pejalan kaki" },
                { id: "OPT_E", html: "pengelolaan arsip bersejarah" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kata <em>pemugaran</em> bermakna <span class="text-red-600 font-bold">proses/cara memugar</span>.</li>' +
                  "<li>Cek opsi: <em>penetapan, pemulihan, pembangunan,</em> dan <em>pengelolaan</em> semuanya juga bermakna proses/perbuatan.</li>" +
                  '<li>Hati-hati jebakan kata mirip: <em>pemukiman</em> (proses memukimkan) vs <em>permukiman</em> (tempat bermukim)&mdash;pada konteks <span class="text-red-600 font-bold">&ldquo;pemukiman warga di bantaran sungai&rdquo;</span>, kata tersebut digunakan merujuk pada lokasi/kawasan tempat tinggal, berbeda dari makna proses pada keempat opsi lainnya.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 23 -> W2-PPU-L4-05 (ISIAN_ANGKA)
        {
          item_id: "W2-PPU-L4-05",
          level: 4,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Identifikasi Kalimat Tanpa Induk Kalimat",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 70,
          shuffle: false,
          passage_id: "W2-PPU-L4-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PPU No. 4 & Format UTBK)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Di dalam Wacana L4-B terdapat satu kalimat tidak efektif yang kehilangan induk kalimat (tidak memiliki subjek dan predikat utama) akibat penggunaan preposisi <em>bagi</em> di depan subjek. Kalimat tersebut adalah kalimat nomor ... <em>(Ketik hanya 1 angka bulat tanpa tanda kurung atau spasi)</em></p>",
              inputPlaceholder: "Ketik 1 angka nomor kalimat...",
              ansB64: _e("5"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Baca cermat kalimat (5): <em>&ldquo;Namun, bagi para pengelola cagar budaya yang ingin menjaga...&rdquo;</em></li>" +
                  '<li>Seluruh kalimat (5) hanya berupa keterangan (diawali preposisi &ldquo;bagi&rdquo; + perluasan &ldquo;yang...&rdquo;) <span class="text-red-600 font-bold">tanpa pernah ditutup oleh predikat utama</span>!</li>' +
                  '<li>Jadi nomor kalimat yang tidak efektif adalah <span class="text-red-600 font-bold">5</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 24 -> W2-PPU-L4-06 (Bahasa Panda Mandiri — passage_id: "")
        {
          item_id: "W2-PPU-L4-06",
          level: 4,
          topik: "Bahasa Buatan",
          subtopik: "Bahasa Panda dengan Imbuhan Jamak & Negasi",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PPU No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan terjemahan kalimat dalam bahasa buatan berikut!</p>" +
                '<div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 my-2.5 space-y-1 text-sm">' +
                  '<p>&ldquo;Kucing mengejar tikus&rdquo; = <strong>mora zek talu</strong></p>' +
                  '<p>&ldquo;Tikus-tikus tidak mengejar anjing&rdquo; = <strong>bino na-zek mora-im</strong></p>' +
                  '<p>&ldquo;Anjing mengejar kucing-kucing&rdquo; = <strong>talu-im zek bino</strong></p>' +
                "</div>" +
                "<p>Bagaimana cara mengatakan &ldquo;Anjing-anjing tidak mengejar tikus&rdquo; dalam bahasa buatan tersebut?</p>",
              options: [
                { id: "OPT_A", html: "mora na-zek bino-im" },
                { id: "OPT_B", html: "bino-im na-zek mora" },
                { id: "OPT_C", html: "mora-im na-zek bino" },
                { id: "OPT_D", html: "talu na-zek bino-im" },
                { id: "OPT_E", html: "mora zek na-bino-im" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hati-hati jebakan urutan! Bandingkan kalimat 1 &amp; 3: kucing = <em>talu</em>, tikus = <em>mora</em>, anjing = <em>bino</em>, mengejar = <em>zek</em>.</li>" +
                  '<li>Perhatikan posisinya: &ldquo;Kucing (S) mengejar (P) tikus (O)&rdquo; $\\rightarrow$ <em>mora</em> (O) <em>zek</em> (P) <em>talu</em> (S)! Jadi urutan bahasanya adalah <span class="text-red-600 font-bold">O &ndash; P &ndash; S</span>!</li>' +
                  '<li>Cek imbuhannya: <span class="text-red-600 font-bold"><em>na-</em></span> di depan verba = &ldquo;tidak&rdquo;, dan <span class="text-red-600 font-bold"><em>-im</em></span> di belakang nomina = bentuk jamak (kata ulang).</li>' +
                  '<li>Terjemahkan &ldquo;Anjing-anjing (S) tidak mengejar (P) tikus (O)&rdquo; ke pola O&ndash;P&ndash;S: <em>mora</em> + <em>na-zek</em> + <em>bino-im</em> $\\rightarrow$ <span class="text-red-600 font-bold">mora na-zek bino-im</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 5 — HOTS PUNCAK / TANTANGAN AKSELERASI (No. 25 s.d. No. 30)
      ====================================================================== */
      5: [
        // No. 25 -> W2-PPU-L5-01 (shuffle: false karena opsi urut nomor kalimat)
        {
          item_id: "W2-PPU-L5-01",
          level: 5,
          topik: "Frasa & Sintaksis",
          subtopik: "Kesamaan Pola Inti Kalimat (S-P-O-K)",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "W2-PPU-L5-A",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PPU No. 8)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan kalimat acuan berikut!</p>" +
                '<p class="italic bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 my-2">&ldquo;Tim peneliti universitas mengembangkan perangkat sensor gempa itu untuk memantau pergerakan lempeng secara berkala.&rdquo;</p>' +
                "<p>Kalimat dalam Wacana L5-A yang memiliki pola sintaksis dasar yang persis sama (Subjek &ndash; Predikat aktif transitif &ndash; Objek &ndash; Keterangan tujuan) dengan kalimat acuan tersebut adalah ...</p>",
              options: [
                { id: "OPT_A", html: "kalimat (1)" },
                { id: "OPT_B", html: "kalimat (2)" },
                { id: "OPT_C", html: "kalimat (4)" },
                { id: "OPT_D", html: "kalimat (6)" },
                { id: "OPT_E", html: "kalimat (8)" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Bedah pola kalimat acuan: Tim peneliti universitas (S) / mengembangkan (P) / perangkat sensor gempa itu (O) / untuk memantau... (Keterangan tujuan).</li>" +
                  '<li>Bandingkan langsung dengan kalimat (2): <span class="text-red-600 font-bold">Pemerintah kota (S) / memanfaatkan (P) / sistem cerdas tersebut (O) / untuk memetakan wilayah rawan banjir secara akurat (Keterangan tujuan)</span>.</li>' +
                  '<li>Kalimat (1) &amp; (4) tidak punya Keterangan tujuan; kalimat (6) berpola S&ndash;P&ndash;Pel&ndash;K waktu; kalimat (8) diawali Keterangan syarat. Jawaban presisi: <span class="text-red-600 font-bold">kalimat (2) (Opsi B)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 26 -> W2-PPU-L5-02
        {
          item_id: "W2-PPU-L5-02",
          level: 5,
          topik: "Semantik & Makna Kata",
          subtopik: "Makna Asosiatif / Metafora Kontekstual",
          format: "PG_5",
          t_min: 10,
          t_soft: 80,
          shuffle: true,
          passage_id: "W2-PPU-L5-A",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PPU No. 12-15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Ungkapan <strong>cermin retak</strong> pada kalimat (5) Wacana L5-A digunakan penulis untuk mengasosiasikan teknologi kecerdasan buatan dengan ...</p>",
              options: [
                { id: "OPT_A", html: "perangkat keras komputer yang mudah pecah saat memproses data publik dalam jumlah besar" },
                { id: "OPT_B", html: "sistem digital yang memantulkan realitas sosial secara terdistorsi akibat data historis yang bias" },
                { id: "OPT_C", html: "kebijakan pemerintah kota yang gagal membangun jaringan internet di daerah rawan banjir" },
                { id: "OPT_D", html: "algoritma canggih yang mampu menghapus seluruh prasangka sosial masa lalu secara otomatis" },
                { id: "OPT_E", html: "lembaga audit independen yang memecah belah kepercayaan masyarakat terhadap teknologi" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Baca lanjutan kalimat (5) yang langsung menjelaskan metaforanya: <span class="text-red-600 font-bold">&ldquo;cermin retak teknologi yang memantulkan prasangka sosial masa lalu ke masa depan.&rdquo;</span></li>' +
                  '<li>Artinya teknologi hanya memantulkan ulang data manusia, dan karena datanya bias (&ldquo;retak&rdquo;), pantulannya pun terdistorsi/timpang $\\rightarrow$ <span class="text-red-600 font-bold">sistem digital yang memantulkan realitas sosial secara terdistorsi akibat data historis yang bias</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 27 -> W2-PPU-L5-03 (PGK_TABEL 4 Baris Benar/Salah)
        {
          item_id: "W2-PPU-L5-03",
          level: 5,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Evaluasi Semantik & Kohesi Wacana",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 95,
          shuffle: true,
          passage_id: "W2-PPU-L5-A",
          source_label: "Pengembangan HOTS PPU SNBT",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Tentukan apakah setiap pernyataan analisis kebahasaan mengenai Wacana L5-A berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Kata <em>steril</em> pada kalimat (3) digunakan secara denotatif (makna sebenarnya) yang merujuk pada kebersihan ruang bedah dari kuman."
                },
                {
                  id: "R2",
                  html: "Konjungsi <em>Namun</em> pada kalimat (3) menandai pergeseran nada teks dari optimisme manfaat teknologi menuju sikap kritis atas risikonya."
                },
                {
                  id: "R3",
                  html: "Kata <em>menggerus</em> pada kalimat (8) bermakna kiasan yang sejajar dengan <em>mengikis secara perlahan</em>."
                },
                {
                  id: "R4",
                  html: "Frasa <em>audit algoritma</em> (kalimat 6) berpola makna yang sama dengan frasa <em>pemeriksaan keuangan</em>."
                }
              ],
              ansB64: _e("1S-2B-3B-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Salah</span>):</strong> Kata &ldquo;steril dari bias manusia&rdquo; dipakai secara <span class="text-red-600 font-bold">kiasan/konotatif</span> (= bebas dari pengaruh bias), bukan makna denotatif kuman ruang bedah!</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Benar</span>):</strong> Kalimat (1)&ndash;(2) positif soal kecepatan, lalu <em>Namun</em> di kalimat (3) berbelok ke kritik risiko bias.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> <em>Menggerus kepercayaan</em> bermakna kiasan mengikis/menurunkan kepercayaan sedikit demi sedikit.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Keduanya berpola kegiatan evaluasi + objek yang dievaluasi (audit terhadap algoritma $\\approx$ pemeriksaan terhadap keuangan).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 28 -> W2-PPU-L5-04
        {
          item_id: "W2-PPU-L5-04",
          level: 5,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Konjungsi Transisi Antarkalimat",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "W2-PPU-L5-B",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PPU No. 5)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Konjungsi antarkalimat yang paling tepat untuk melengkapi bagian rumpang <strong>[...]</strong> pada awal kalimat (3) Wacana L5-B adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Oleh karena itu" },
                { id: "OPT_B", html: "Dengan demikian" },
                { id: "OPT_C", html: "Kendati demikian" },
                { id: "OPT_D", html: "Lebih jauh lagi" },
                { id: "OPT_E", html: "Di samping itu" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Bandingkan arah gagasan kalimat (2) dan kalimat (3): Kalimat (2) = positif (hidrogen hijau kandidat bahan bakar bebas emisi). Kalimat (3) = <span class="text-red-600 font-bold">negatif/hambatan (biayanya masih $3\\times$ lebih mahal!)</span>.</li>' +
                  '<li>Hubungannya adalah pertentangan, jadi kita butuh konjungsi pertentangan baku <span class="text-red-600 font-bold">&ldquo;Kendati demikian&rdquo;</span>.</li>' +
                  "<li><em>Oleh karena itu</em> &amp; <em>Dengan demikian</em> menyatakan simpulan, sedangkan <em>Lebih jauh lagi</em> &amp; <em>Di samping itu</em> menyatakan penambahan searah.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 29 -> W2-PPU-L5-05 (ISIAN_ANGKA)
        {
          item_id: "W2-PPU-L5-05",
          level: 5,
          topik: "Kohesi & Kalimat Efektif",
          subtopik: "Identifikasi Kesalahan Konjungsi Ganda",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 80,
          shuffle: false,
          passage_id: "W2-PPU-L5-B",
          source_label: "Pengembangan HOTS PPU SNBT",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Di dalam Wacana L5-B terdapat satu kalimat tidak efektif karena memasangkan dua konjungsi intrakalimat secara rancu (<em>meskipun ..., sehingga ...</em>) yang membuat seluruh kalimat kehilangan induk kalimat. Kalimat yang dimaksud adalah kalimat nomor ... <em>(Ketik hanya 1 angka bulat tanpa tanda kurung atau spasi)</em></p>",
              inputPlaceholder: "Ketik 1 angka nomor kalimat...",
              ansB64: _e("5"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek kalimat (5): <em>&ldquo;Meskipun menghadapi hambatan biaya dan logistik yang tinggi, sehingga banyak negara industri tetap mengucurkan insentif...&rdquo;</em></li>" +
                  '<li>Ingat aturan emas kalimat majemuk bertingkat: jika anak kalimat sudah diawali &ldquo;Meskipun&rdquo;, <span class="text-red-600 font-bold">induk kalimat DILARANG diawali konjungsi lagi</span> (<em>sehingga / tetapi / maka</em>)!</li>' +
                  '<li>Cukup hapus kata <em>sehingga</em>, kalimat langsung baku. Maka nomor kalimatnya adalah <span class="text-red-600 font-bold">5</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 30 -> W2-PPU-L5-06 (Bahasa Panda Mandiri — passage_id: "")
        {
          item_id: "W2-PPU-L5-06",
          level: 5,
          topik: "Bahasa Buatan",
          subtopik: "Bahasa Panda Kala Waktu, Pasif, & Kalimat Tanya",
          format: "PG_5",
          t_min: 10,
          t_soft: 100,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PPU No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan empat kalimat terjemahan bahasa buatan berikut secara saksama!</p>" +
                '<div class="rounded-xl bg-slate-50 border border-slate-200 p-3.5 my-2.5 space-y-1 text-sm">' +
                  '<p>&ldquo;Guru sedang menulis laporan&rdquo; = <strong>taro pelin gu-var ka</strong></p>' +
                  '<p>&ldquo;Siswa telah membaca laporan&rdquo; = <strong>nelo sarin di-var re</strong></p>' +
                  '<p>&ldquo;Apakah laporan telah ditulis guru?&rdquo; = <strong>var di-taro pelin-u re?</strong></p>' +
                  '<p>&ldquo;Laporan sedang dibaca siswa&rdquo; = <strong>var gu-nelo sarin-u ka</strong></p>' +
                "</div>" +
                "<p>Berdasarkan seluruh aturan perubahan bentuk di atas, terjemahan yang tepat untuk &ldquo;Apakah laporan sedang ditulis siswa?&rdquo; adalah ...</p>",
              options: [
                { id: "OPT_A", html: "var gu-taro sarin-u ka?" },
                { id: "OPT_B", html: "var di-taro sarin-u ka?" },
                { id: "OPT_C", html: "var gu-nelo pelin-u ka?" },
                { id: "OPT_D", html: "taro sarin gu-var ka?" },
                { id: "OPT_E", html: "var gu-taro sarin-u re?" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Petakan kosakata dasar dari kalimat 1 &amp; 2: menulis/tulis = <em>taro</em>, membaca/baca = <em>nelo</em>, guru = <em>pelin</em>, siswa = <em>sarin</em>, laporan = <em>var</em>.</li>" +
                  '<li>Petakan penanda kala waktu: <span class="text-red-600 font-bold">sedang = <em>gu- ... ka</em></span>, sedangkan <span class="text-red-600 font-bold">telah = <em>di- ... re</em></span>.</li>' +
                  '<li>Petakan pola kalimat pasif (kalimat 3 &amp; 4): <span class="text-red-600 font-bold">Objek (<em>var</em>) + kala-verba + pelaku-<em>u</em> + partikel kala</span> (kalimat tanya cukup menambahkan tanda tanya tanpa menggeser kata).</li>' +
                  '<li>Terapkan ke &ldquo;Apakah laporan sedang ditulis siswa?&rdquo;: <em>var</em> + <em>gu-taro</em> + <em>sarin-u</em> + <em>ka?</em> $\\rightarrow$ <span class="text-red-600 font-bold">var gu-taro sarin-u ka?</span></li>' +
                "</ol>"
              )
            }
          }
        }
      ]
    }
  };
})();
// END_OF_QUESTIONS_W2_PPU_VERIFIED