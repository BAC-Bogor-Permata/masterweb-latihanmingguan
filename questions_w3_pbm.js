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

  // Wacana L1-A (Adaptasi Teks 1 TO-1 Prosus Inten — Tempe di Mata Dunia | No. 1–3)
  window.LATIHAN_PASSAGES["W3-PBM-L1-A"] = {
    title: "Wacana L1-A • Tempe di Mata Dunia",
    html:
      "<p>(1) Tempe merupakan makanan tradisional khas Jawa yang terbuat dari fermentasi kedelai dengan bantuan kapang <em>Rhizopus oligosporus</em>. " +
      "(2) Kehadiran tempe sudah lama menjadi <strong>buah bibir</strong> di kalangan pecinta pangan sehat dunia. " +
      "(3) Selain kaya protein nabati, tempe juga mudah diolah menjadi berbagai hidangan bergizi. " +
      "(4) Saat ini, penelitian tentang tempe banyak <strong>di lakukan</strong> oleh ilmuwan dari luar negeri. " +
      "(5) Para perajin lokal pun terus menjaga kualitas tempe agar tetap diminati masyarakat.</p>"
  };

  // Wacana L1-B (Adaptasi Teks 3 TO-1 Prosus Inten — Dampak Ikan Sapu-Sapu | No. 4–5)
  window.LATIHAN_PASSAGES["W3-PBM-L1-B"] = {
    title: "Wacana L1-B • Dampak Ikan Sapu-Sapu",
    html:
      "<p>(1) Ikan sapu-sapu selama ini dikenal masyarakat sebagai pembersih kaca akuarium. " +
      "(2) Namun, di sungai liar, ikan ini justru menjadi spesies asing invasif yang sulit dikendalikan. " +
      "(3) Kebiasaan ikan ini menggali lubang di tepi sungai memicu erosi tebing, meningkatkan kekeruhan air dan mempercepat pendangkalan. " +
      "(4) Fenomena ini memunculkan <strong>mengenai</strong> kekhawatiran terhadap masa depan keanekaragaman hayati di perairan Indonesia.</p>"
  };

  // Wacana L2-A (Adaptasi Teks 3 TO-1 Prosus Inten — Ekosistem Sungai & Ikan Sapu-Sapu | No. 7–9)
  window.LATIHAN_PASSAGES["W3-PBM-L2-A"] = {
    title: "Wacana L2-A • Ekosistem Sungai & Ikan Sapu-Sapu",
    html:
      "<p>(1) Populasi ikan sapu-sapu terus meningkat di berbagai sungai di Indonesia dan mulai <strong>mengusik</strong> keseimbangan ekosistem. " +
      "(2) Ikan ini mampu bertahan hidup di perairan <strong>miskin</strong> oksigen dan tercemar limbah yang tidak dapat dihuni ikan lokal. " +
      "(3) Selain kompetisi pakan dan ruang, ikan ini juga sering memangsa telur ikan lain. " +
      "(4) Ini berdampak pada terganggunya regenerasi ikan lokal. " +
      "(5) Akibatnya, populasi ikan asli sungai terus menyusut dari tahun ke tahun.</p>"
  };

  // Wacana L2-B (Kebiasaan Tidur Remaja & Gadget | No. 10–11)
  window.LATIHAN_PASSAGES["W3-PBM-L2-B"] = {
    title: "Wacana L2-B • Kebiasaan Tidur Remaja & Gadget",
    html:
      "<p>(1) Penggunaan gawai sebelum tidur dapat <strong>mempengaruhi</strong> kualitas istirahat remaja secara signifikan. " +
      "(2) Cahaya biru dari layar ponsel menghambat produksi hormon melatonin yang mengatur siklus tidur alami. " +
      "(3) Selain itu, kebiasaan begadang pada masa <strong>pasca ujian</strong> sering terbawa hingga hari-hari sekolah biasa. " +
      "(4) Akibatnya, banyak siswa merasa mengantuk saat mengikuti pelajaran pagi di kelas.</p>"
  };

  // Wacana L3-A (Teks 1 TO-1 Prosus Inten — Tempe & Hak Paten | No. 13–15)
  window.LATIHAN_PASSAGES["W3-PBM-L3-A"] = {
    title: "Wacana L3-A • Tempe & Hak Paten",
    html:
      "<p>(1) Tempe (makanan khas masyarakat Jawa) terbuat dari fermentasi kedelai yang menggunakan beberapa jenis kapang, yakni jenis kapang a) <em>Rhizopus oligosporus</em>, b) <em>Rhizopus oryzae</em>, c) <em>Rhizopus stolonifer</em>, atau d) <em>Rhizopus arrhizus</em>. " +
      "(2) Kehadiran tempe sudah lama menjadi buah bibir di dunia. " +
      "(3) Bahkan, berbagai penelitian tentang tempe dikembangkan di sejumlah negara, seperti Jerman, Jepang, dan Amerika Serikat. " +
      "(4) Indonesia sendiri berusaha meneliti dan mengembangkan galur (<em>strain</em>) unggul <em>Rhizopus</em>. " +
      "(5) Ini (dipercaya) dapat menghasilkan tempe yang lebih cepat, berkualitas, serta memperbaiki kandungan gizi tempe.</p>" +
      "<p>(6) Namun, tempe (pangan fermentasi yang digunakan sebagai pengganti daging dan banyak dikonsumsi masyarakat Indonesia) hak patennya tidak dimiliki bangsa ini. " +
      "(7) Sebanyak 35 hak paten (baik dari segi pembuatan dan produk) yang berhubungan dengan tempe malah dimiliki Amerika Serikat. " +
      "(8) Selain itu, ada juga Jepang yang memiliki enam hak paten yang berkaitan dengan tempe. " +
      "(9) Indonesia sendiri baru mempunyai dua yang didaftarkan, itu pun belum dianggap sebagai hak paten. " +
      "(10) Hal ini bisa menjadi bumerang bagi perajin tempe di Indonesia sehingga mereka harus berhati-hati ketika memproduksi tempe. " +
      "(11) Bisa jadi, kelak <strong>[...]</strong>. " +
      "(12) Lebih-lebih, Jepang sudah mematenkan ragi jenis <em>Rhizopus</em>. " +
      "(13) Mereka bahkan mengeklaim orang yang menemukan ragi <em>Rhizopus oligosporus</em> terbaru adalah seorang Jepang bernama T. Yokotsuka.</p>"
  };

  // Wacana L3-B (Teks 4 TO-1 Prosus Inten — Keamanan Ruang Akademik | No. 16–17)
  window.LATIHAN_PASSAGES["W3-PBM-L3-B"] = {
    title: "Wacana L3-B • Keamanan Ruang Akademik",
    html:
      "<p>(1) Munculnya kasus kekerasan seksual di berbagai lembaga perguruan tinggi menjadi sorotan tajam dan memicu diskusi panjang mengenai keamanan ruang akademik. " +
      "(2) Rangkaian kasus ini membuka tabir bahwa kekerasan seksual di kampus telah bergeser ke ruang digital. " +
      "(3) <strong>Dan tidak lagi membutuhkan kontak fisik untuk menghancurkan harkat dan martabat manusia.</strong> " +
      "(4) Apa yang dilakukan bukan lagi sekadar masalah etika dan candaan internal kelompok, melainkan sudah masuk ke ranah tindak pidana. " +
      "(5) Mayoritas korban merupakan kelompok usia produktif. " +
      "(6) Pola yang sama terlihat pada usia pelaku yang berada pada rentang yang sama, yakni usia pascasekolah menengah atas antara 18 sampai 24 tahun.</p>" +
      "<p>(7) Fakta ini juga menegaskan fenomena sistemis yang mencerminkan <strong>[...]</strong> dari kekerasan berbasis gender yang menampilkan masalah kecil saja dari masalah yang kian mengkhawatirkan di tingkat nasional. " +
      "(8) Hal ini berkaitan erat dengan budaya pemerkosaan atau <em>rape culture</em> yang dinormalisasi serta dibenarkan dalam media dan budaya populer.</p>"
  };

  // Wacana L4-A (Teks 2 TO-1 Prosus Inten — Program Makan Bergizi Gratis | No. 19–21, penomoran bersih 1–11)
  window.LATIHAN_PASSAGES["W3-PBM-L4-A"] = {
    title: "Wacana L4-A • Program Makan Bergizi Gratis",
    html:
      "<p>(1) Sejak digulirkan pertama kali pada Februari 2025, Program Makan Bergizi Gratis (MBG), salah satu program utama pemerintah, menjadi sorotan publik. " +
      "(2) Saat berpidato di Pertemuan Tahunan <em>World Economic Forum</em> (WEF) pada 22 Februari 2026 di Davos, Swiss, Presiden Prabowo Subianto menargetkan 82,9 juta porsi makanan per hari tahun ini. " +
      "(3) Program ini menyasar banyak kalangan guna memenuhi kebutuhan gizinya, seperti para pelajar, kelompok ibu hamil dan menyusui, serta kalangan lanjut usia. " +
      "(4) Program MBG diselenggarakan oleh Badan Gizi Nasional (BGN), lembaga yang dibentuk berdasarkan Peraturan Presiden No. 83 Tahun 2024 tentang Badan Gizi Nasional. " +
      "(5) BGN, dibentuk oleh Presiden untuk melaksanakan tugas pemenuhan gizi nasional. " +
      "(6) Alokasi anggaran untuk mendukung Program MBG sangat besar. " +
      "(7) Dalam keterangan pers yang dirilis pada 30 Maret 2026, Kepala BGN, Dadan Hindayana, mengatakan bahwa alokasi anggaran pendapatan dan belanja negara (APBN) yang dikelola BGN senilai Rp268 triliun.</p>" +
      "<p>(8) Program MBG yang telah berjalan selama setahun memperoleh respons positif dari publik. " +
      "(9) Hal ini diambil dari temuan kepuasan dengan perbandingan 70% puas dan 30% tidak puas. " +
      "(10) <strong>[...]</strong>, terdapat perbedaan kepuasan publik terhadap Program MBG yang dirilis lembaga survei lain. " +
      "(11) Survei Indikator Politik Indonesia menunjukkan bahwa 61% responden tidak memercayai tata kelola anggaran MBG karena adanya indikasi praktik korupsi.</p>"
  };

  // Wacana L4-B (Teks 3 TO-1 Prosus Inten — Bahaya Ikan Sapu-Sapu bagi Nelayan | No. 22–23)
  window.LATIHAN_PASSAGES["W3-PBM-L4-B"] = {
    title: "Wacana L4-B • Bahaya Ikan Sapu-Sapu bagi Nelayan",
    html:
      "<p>(1) Ikan sapu-sapu melalui Permen KP No. 19 Tahun 2020 dikategorikan sebagai spesies asing invasif. " +
      "(2) Kemampuan adaptifnya menjadikan ikan ini mampu bertahan di perairan miskin oksigen dan tercemar limbah. " +
      "(3) Kebiasaan ikan ini menggali lubang untuk bersarang di tepi sungai memicu erosi tebing, meningkatkan kekeruhan air, serta mempercepat pendangkalan. " +
      "(4) Belum lagi, karena tubuhnya yang keras dan siripnya yang <strong>[...]</strong> sehingga sering merusak jaring nelayan, ikan ini juga menjadi penyebab menurunnya <strong>[...]</strong> nelayan. " +
      "(5) Fenomena ini menimbulkan kekhawatiran terhadap masa depan keanekaragaman hayati di perairan Indonesia dan perekonomian masyarakat.</p>"
  };

  // Wacana L5-A (Transformasi Perbankan Digital & Keamanan Siber | No. 25–27)
  window.LATIHAN_PASSAGES["W3-PBM-L5-A"] = {
    title: "Wacana L5-A • Transformasi Perbankan Digital & Keamanan Siber",
    html:
      "<p>(1) Akselerasi layanan perbankan digital memudahkan nasabah bertransaksi lintas batas; namun, kemudahan tersebut juga membuka celah kejahatan siber yang kian terorganisasi. " +
      "(2) Serangan rekayasa sosial&mdash;seperti tautan palsu berkedok undangan atau tagihan paket&mdash;kerap mengeksploitasi kelengahan psikologis pengguna, bukan semata kelemahan sistem bank. " +
      "(3) Bahkan, pada kasus tertentu, sebagian masyarakat justru sering menyalahkan korban penipuan yang dianggap lalai menjaga kerahasiaan data pribadinya. " +
      "(4) Untuk mengantisipasi risiko tersebut, maka perbankan nasional wajib menerapkan autentikasi berlapis sekaligus mengedukasi nasabah secara berkala. " +
      "(5) Selain perlindungan teknis, regulasi pelindungan data pribadi harus ditegakkan secara konsisten agar kepercayaan publik tetap terjaga.</p>"
  };

  // Wacana L5-B (Konservasi Terumbu Karang & Ekonomi Biru | No. 28–29)
  window.LATIHAN_PASSAGES["W3-PBM-L5-B"] = {
    title: "Wacana L5-B • Konservasi Terumbu Karang & Ekonomi Biru",
    html:
      "<p>(1) Terumbu karang tropis di perairan Nusantara berperan vital sebagai pelindung alami garis pantai dari abrasi gelombang besar. " +
      "(2) Selain itu, ekosistem ini menjadi habitat pemijahan bagi ribuan spesies ikan bernilai ekonomi tinggi. " +
      "(3) Kenaikan suhu permukaan laut akibat perubahan iklim memicu fenomena pemutihan karang secara massal. " +
      "(4) Ketika karang kehilangan alga simbiotiknya dalam waktu lama, jaringan karang akan mati dan runtuh menjadi puing kapur. " +
      "(5) <strong>Oleh karena itu, bagi pemerintah daerah dan komunitas nelayan harus berkolaborasi dalam membangun zona larang tangkap serta memulihkan terumbu karang.</strong></p>"
  };

  /* ==========================================================================
     BANK SOAL W3_PBM — 30 BUTIR LENGKAP (6 SOAL x 5 LEVEL)
  ========================================================================== */
  window.LATIHAN_BANK["W3_PBM"] = {
    week_id: "W3",
    subtes: "PBM",
    subtes_name: "Pemahaman Bacaan dan Menulis",
    levels: {
      /* ======================================================================
         LEVEL 1 — FONDASI SANGAT DASAR (No. 1 s.d. No. 6)
      ====================================================================== */
      1: [
        // No. 1 -> W3-PBM-L1-01
        {
          item_id: "W3-PBM-L1-01",
          level: 1,
          topik: "Diksi & Pemaknaan",
          subtopik: "Pengganti Ungkapan / Idiom",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "W3-PBM-L1-A",
          source_label: "TO-1 Prosus Inten (PBM No. 5)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kata atau frasa yang paling tepat untuk menggantikan ungkapan <strong>buah bibir</strong> dalam kalimat (2) Wacana L1-A adalah ...</p>",
              options: [
                { id: "OPT_A", html: "perdebatan umum" },
                { id: "OPT_B", html: "polemik" },
                { id: "OPT_C", html: "bahan pembicaraan" },
                { id: "OPT_D", html: "kontroversi" },
                { id: "OPT_E", html: "pertikaian" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pahami makna idiom baku <em>buah bibir</em> menurut KBBI: <span class="text-red-600 font-bold">sesuatu yang menjadi bahan pembicaraan orang banyak</span>.</li>' +
                  "<li>Cek nuansa konteks kalimat (2): kalimatnya positif (pangan sehat dunia), sehingga kata bernuansa konflik seperti <em>polemik</em>, <em>kontroversi</em>, dan <em>pertikaian</em> pasti salah.</li>" +
                  '<li>Jawaban yang tepat adalah <span class="text-red-600 font-bold">bahan pembicaraan</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 2 -> W3-PBM-L1-02
        {
          item_id: "W3-PBM-L1-02",
          level: 1,
          topik: "Ejaan & Tanda Baca",
          subtopik: "Penulisan Imbuhan di- vs Kata Depan di",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "W3-PBM-L1-A",
          source_label: "Pengembangan Kaidah EYD V (PBM SNBT)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Penulisan bentuk <strong>di lakukan</strong> pada kalimat (4) Wacana L1-A tidak sesuai dengan kaidah EYD V. Perbaikan yang benar adalah ...</p>",
              options: [
                { id: "OPT_A", html: "di-lakukan" },
                { id: "OPT_B", html: "dilakukan" },
                { id: "OPT_C", html: "di lakukanlah" },
                { id: "OPT_D", html: "di Lakukan" },
                { id: "OPT_E", html: "dilaku kan" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat aturan emas <em>di-</em>: <span class="text-red-600 font-bold">ditulis serangkai jika merupakan awalan kata kerja pasif</span> (bisa diubah jadi <em>me-</em>: <em>melakukan</em> $\\rightarrow$ <em>dilakukan</em>).</li>' +
                  "<li>Ditulis terpisah HANYA jika menunjukkan tempat/waktu (contoh: <em>di pasar</em>, <em>di sekolah</em>).</li>" +
                  '<li>Jadi perbaikan yang tepat adalah <span class="text-red-600 font-bold">dilakukan</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 3 -> W3-PBM-L1-03
        {
          item_id: "W3-PBM-L1-03",
          level: 1,
          topik: "Diksi & Pemaknaan",
          subtopik: "Kata Baku Bahasa Indonesia",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "W3-PBM-L1-A",
          source_label: "Pengembangan Kaidah KBBI (PBM SNBT)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Manakah deretan kata di bawah ini yang seluruhnya ditulis dengan ejaan baku sesuai KBBI?</p>",
              options: [
                { id: "OPT_A", html: "kualitas, protein, tradisional" },
                { id: "OPT_B", html: "kwalitas, protein, tradisionil" },
                { id: "OPT_C", html: "kualitas, proteyin, tradisional" },
                { id: "OPT_D", html: "kwalitas, protein, tradisional" },
                { id: "OPT_E", html: "kualitas, protein, tradisionil" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek bentuk baku KBBI: <span class="text-red-600 font-bold">kualitas</span> (bukan <em>kwalitas</em>), <span class="text-red-600 font-bold">protein</span> (bukan <em>proteyin</em>), dan <span class="text-red-600 font-bold">tradisional</span> (akhiran <em>-al</em>, bukan <em>-il</em>).</li>' +
                  '<li>Deretan yang seluruhnya baku adalah <span class="text-red-600 font-bold">kualitas, protein, tradisional</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 4 -> W3-PBM-L1-04
        {
          item_id: "W3-PBM-L1-04",
          level: 1,
          topik: "Kalimat Efektif",
          subtopik: "Kehematan & Transivitas Predikat",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "W3-PBM-L1-B",
          source_label: "TO-1 Prosus Inten (PBM No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kata yang harus dihilangkan agar kalimat (4) pada Wacana L1-B menjadi kalimat baku dan efektif adalah ...</p>",
              options: [
                { id: "OPT_A", html: "mengenai" },
                { id: "OPT_B", html: "terhadap" },
                { id: "OPT_C", html: "keanekaragaman" },
                { id: "OPT_D", html: "di" },
                { id: "OPT_E", html: "perairan" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek struktur predikat kalimat (4): kata kerja transitif <em>memunculkan</em> harus <span class="text-red-600 font-bold">langsung diikuti Objek (<em>kekhawatiran</em>)</span> tanpa disisipi kata depan.</li>' +
                  '<li>Kata depan <span class="text-red-600 font-bold">mengenai</span> menghalangi hubungan Predikat&ndash;Objek sehingga wajib dihilangkan.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 5 -> W3-PBM-L1-05
        {
          item_id: "W3-PBM-L1-05",
          level: 1,
          topik: "Ejaan & Tanda Baca",
          subtopik: "Tanda Koma pada Perincian",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "W3-PBM-L1-B",
          source_label: "Pengembangan Kaidah EYD V (PBM SNBT)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perbaikan penggunaan tanda baca koma pada kalimat (3) Wacana L1-B sesuai EYD V adalah dengan menambahkan tanda koma sebelum kata ...</p>",
              options: [
                { id: "OPT_A", html: "menggali" },
                { id: "OPT_B", html: "memicu" },
                { id: "OPT_C", html: "meningkatkan" },
                { id: "OPT_D", html: "dan" },
                { id: "OPT_E", html: "pendangkalan" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Perhatikan perincian 3 unsur di kalimat (3): (1) <em>memicu erosi tebing</em>, (2) <em>meningkatkan kekeruhan air</em>, dan (3) <em>mempercepat pendangkalan</em>.</li>" +
                  '<li>Kaidah EYD V wajib: dalam perincian 3 unsur atau lebih, <span class="text-red-600 font-bold">tanda koma wajib dipasang sebelum kata &ldquo;dan&rdquo; / &ldquo;atau&rdquo;</span>!</li>' +
                  '<li>Jadi tambahkan koma sebelum kata <span class="text-red-600 font-bold">dan</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 6 -> W3-PBM-L1-06 (Soal Mandiri — passage_id: "")
        {
          item_id: "W3-PBM-L1-06",
          level: 1,
          topik: "Kepaduan Paragraf",
          subtopik: "Pengurutan Kalimat Dasar",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PBM No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan empat kalimat acak berikut!</p>" +
                '<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 my-2.5 space-y-1.5 text-sm">' +
                  "<p>(1) Setelah biji kopi dipetik, petani menjemurnya di bawah sinar matahari hingga kering.</p>" +
                  "<p>(2) Kopi arabika dari dataran tinggi Gayo terkenal karena cita rasanya yang khas.</p>" +
                  "<p>(3) Biji kopi yang sudah kering kemudian dikupas kulitnya dan disangrai hingga harum.</p>" +
                  "<p>(4) Proses pengolahannya yang teliti menjadi salah satu kunci kualitas kopi tersebut.</p>" +
                "</div>" +
                "<p>Urutan kalimat yang tepat agar membentuk paragraf yang padu adalah ...</p>",
              options: [
                { id: "OPT_A", html: "2-1-3-4" },
                { id: "OPT_B", html: "2-4-1-3" },
                { id: "OPT_C", html: "4-2-1-3" },
                { id: "OPT_D", html: "1-3-2-4" },
                { id: "OPT_E", html: "2-4-3-1" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cari kalimat pembuka paling umum (tanpa kata rujukan): kalimat (2) memperkenalkan Kopi Gayo.</li>" +
                  '<li>Sambungkan ke rujukan &ldquo;kopi tersebut&rdquo; di kalimat (4) yang memperkenalkan proses pengolahan.</li>' +
                  '<li>Lanjutkan urutan kronologisnya: dipetik &amp; dijemur (1) $\\rightarrow$ sudah kering lalu disangrai (3). Urutan utuh: <span class="text-red-600 font-bold">2-4-1-3</span>.</li>' +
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
        // No. 7 -> W3-PBM-L2-01
        {
          item_id: "W3-PBM-L2-01",
          level: 2,
          topik: "Kalimat Efektif",
          subtopik: "Penggabungan Dua Kalimat",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "W3-PBM-L2-A",
          source_label: "TO-1 Prosus Inten (PBM No. 13)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kalimat manakah yang paling efektif sebagai hasil penggabungan kalimat (3) dan kalimat (4) pada Wacana L2-A?</p>",
              options: [
                { id: "OPT_A", html: "Selain kompetisi pakan dan ruang, ikan ini juga sering memangsa telur ikan lain karena berdampak pada terganggunya regenerasi ikan lokal." },
                { id: "OPT_B", html: "Selain kompetisi pakan dan ruang, ikan ini juga sering memangsa telur ikan lain dan berdampak pada terganggunya regenerasi ikan lokal." },
                { id: "OPT_C", html: "Selain kompetisi pakan dan ruang, ikan ini juga sering memangsa telur ikan lain sehingga berdampak pada terganggunya regenerasi ikan lokal." },
                { id: "OPT_D", html: "Selain kompetisi pakan dan ruang, ikan ini juga sering memangsa telur ikan lain bukan hanya berdampak pada terganggunya regenerasi ikan lokal." },
                { id: "OPT_E", html: "Selain kompetisi pakan dan ruang, ikan ini juga sering memangsa telur ikan lain lalu berdampak pada terganggunya regenerasi ikan lokal." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Identifikasi hubungan logis kalimat (3) dan (4): memangsa telur ikan lain = sebab, terganggunya regenerasi ikan lokal = akibat.</li>" +
                  '<li>Kata hubung intrakalimat penanda sebab&ndash;akibat adalah <span class="text-red-600 font-bold">sehingga</span> (bukan <em>karena</em> yang justru membalik sebab&ndash;akibat, dan bukan <em>lalu</em>).</li>' +
                  '<li>Jawaban paling efektif: <span class="text-red-600 font-bold">...memangsa telur ikan lain sehingga berdampak pada terganggunya regenerasi ikan lokal.</span></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 8 -> W3-PBM-L2-02
        {
          item_id: "W3-PBM-L2-02",
          level: 2,
          topik: "Diksi & Pemaknaan",
          subtopik: "Ketepatan Pilihan Kata",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "W3-PBM-L2-A",
          source_label: "TO-1 Prosus Inten (PBM No. 15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kata yang paling tepat untuk menggantikan kata <strong>mengusik</strong> pada kalimat (1) Wacana L2-A adalah ...</p>",
              options: [
                { id: "OPT_A", html: "mengganggu" },
                { id: "OPT_B", html: "merusak" },
                { id: "OPT_C", html: "menghambat" },
                { id: "OPT_D", html: "merintangi" },
                { id: "OPT_E", html: "membendung" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Menurut KBBI, arti utama <em>mengusik</em> adalah <span class="text-red-600 font-bold">mengganggu atau menyinggung</span> (ketenangan/keseimbangan).</li>' +
                  '<li>Dalam kolokasi ilmiah &ldquo;keseimbangan ekosistem&rdquo;, padanan paling persis dan sepadan adalah <span class="text-red-600 font-bold">mengganggu</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 9 -> W3-PBM-L2-03
        {
          item_id: "W3-PBM-L2-03",
          level: 2,
          topik: "Diksi & Pemaknaan",
          subtopik: "Evaluasi Ketepatan Istilah",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "W3-PBM-L2-A",
          source_label: "TO-1 Prosus Inten (PBM No. 14)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Penggunaan kata <strong>miskin</strong> dalam frasa &ldquo;<em>perairan miskin oksigen</em>&rdquo; pada kalimat (2) Wacana L2-A seharusnya ...</p>",
              options: [
                { id: "OPT_A", html: "dihilangkan." },
                { id: "OPT_B", html: "dibiarkan saja (sudah benar)." },
                { id: "OPT_C", html: "diganti menjadi sedikit." },
                { id: "OPT_D", html: "didahului kata yang." },
                { id: "OPT_E", html: "diikuti kata akan." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Dalam KBBI dan istilah ekologi baku, kata <em>miskin</em> juga bermakna <span class="text-red-600 font-bold">&ldquo;tidak berlimpah / sangat kurang kandungannya&rdquo;</span> (contoh: <em>tanah miskin hara</em>, <em>perairan miskin oksigen</em>).</li>' +
                  '<li>Jadi penggunaan kata tersebut sudah tepat dan baku $\\rightarrow$ <span class="text-red-600 font-bold">dibiarkan saja (sudah benar)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 10 -> W3-PBM-L2-04
        {
          item_id: "W3-PBM-L2-04",
          level: 2,
          topik: "Ejaan & Tanda Baca",
          subtopik: "Peluluhan Imbuhan meN-",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "W3-PBM-L2-B",
          source_label: "Pengembangan Kaidah EYD V (PBM SNBT)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Penulisan kata bercetak tebal <strong>mempengaruhi</strong> pada kalimat (1) Wacana L2-B tidak baku. Bentuk bakunya yang sesuai kaidah peluluhan bunyi K&ndash;P&ndash;T&ndash;S adalah ...</p>",
              options: [
                { id: "OPT_A", html: "mengaruhi" },
                { id: "OPT_B", html: "memengaruhi" },
                { id: "OPT_C", html: "mepengaruhi" },
                { id: "OPT_D", html: "dipengaruhi" },
                { id: "OPT_E", html: "berpengaruh" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat hukum peluluhan KPTS: kata dasar berawalan <span class="text-red-600 font-bold">k, p, t, s</span> yang diikuti vokal <span class="text-red-600 font-bold">WAJIB LULUH</span> saat mendapat awalan <em>meN-</em>.</li>' +
                  '<li>Kata dasar <em>pengaruh</em> (awal <em>p</em> + vokal <em>e</em>): <em>meN-</em> + <em>pengaruh</em> + <em>-i</em> = <span class="text-red-600 font-bold">memengaruhi</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 11 -> W3-PBM-L2-05
        {
          item_id: "W3-PBM-L2-05",
          level: 2,
          topik: "Ejaan & Tanda Baca",
          subtopik: "Penulisan Bentuk Terikat",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "W3-PBM-L2-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PBM No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Sesuai EYD V, perbaikan penulisan bentuk terikat <strong>pasca ujian</strong> pada kalimat (3) Wacana L2-B yang tepat adalah ...</p>",
              options: [
                { id: "OPT_A", html: "pasca-ujian" },
                { id: "OPT_B", html: "pasca Ujian" },
                { id: "OPT_C", html: "pascaujian" },
                { id: "OPT_D", html: "pasca 'ujian'" },
                { id: "OPT_E", html: "pascaujiannya" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kaidah EYD V: bentuk terikat seperti <em>pasca-, antar-, pra-, sub-, non-, tuna-</em> ditulis <span class="text-red-600 font-bold">SERANGKAI</span> dengan kata dasar berikutnya jika huruf awalnya kecil!</li>' +
                  '<li>Tanda hubung (<em>-</em>) hanya dipakai jika diikuti huruf kapital (misal <em>pasca-SNBT</em>). Jadi <em>pasca</em> + <em>ujian</em> $\\rightarrow$ <span class="text-red-600 font-bold">pascaujian</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 12 -> W3-PBM-L2-06 (Soal Mandiri — passage_id: "")
        {
          item_id: "W3-PBM-L2-06",
          level: 2,
          topik: "Kepaduan Paragraf",
          subtopik: "Urutan Kalimat Prosedural",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PBM No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan empat kalimat berikut!</p>" +
                '<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 my-2.5 space-y-1.5 text-sm">' +
                  "<p>(1) Langkah pertama adalah memilah sampah organik dan anorganik sejak dari dapur rumah.</p>" +
                  "<p>(2) Pengelolaan sampah rumah tangga yang baik sebenarnya dapat dimulai dari kebiasaan sederhana.</p>" +
                  "<p>(3) Sementara itu, sampah anorganik yang bersih dapat disetorkan ke bank sampah terdekat.</p>" +
                  "<p>(4) Sampah organik tersebut kemudian dapat diolah menjadi kompos untuk tanaman pekarangan.</p>" +
                "</div>" +
                "<p>Urutan yang paling padu untuk membentuk satu paragraf utuh adalah ...</p>",
              options: [
                { id: "OPT_A", html: "2-1-3-4" },
                { id: "OPT_B", html: "1-4-3-2" },
                { id: "OPT_C", html: "2-1-4-3" },
                { id: "OPT_D", html: "2-4-1-3" },
                { id: "OPT_E", html: "1-2-4-3" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Pembuka umum = (2) (kebiasaan sederhana mengelola sampah).</li>" +
                  "<li>Rincian pertama = (1) (pilah organik dan anorganik).</li>" +
                  '<li>Ikuti urutan objeknya: bahas organik dulu di (4) (&ldquo;Sampah organik tersebut&rdquo;), lalu bandingkan dengan anorganik di (3) (&ldquo;Sementara itu, sampah anorganik&rdquo;). Urutan: <span class="text-red-600 font-bold">2-1-4-3</span>.</li>' +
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
        // No. 13 -> W3-PBM-L3-01 (shuffle: false karena opsi urut nomor kalimat)
        {
          item_id: "W3-PBM-L3-01",
          level: 3,
          topik: "Ejaan & Tanda Baca",
          subtopik: "Ketepatan Tanda Kurung",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: false,
          passage_id: "W3-PBM-L3-A",
          source_label: "TO-1 Prosus Inten (PBM No. 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Penggunaan tanda baca kurung (...) yang tidak tepat pada Wacana L3-A terdapat pada ...</p>",
              options: [
                { id: "OPT_A", html: "Kalimat (1)" },
                { id: "OPT_B", html: "Kalimat (4)" },
                { id: "OPT_C", html: "Kalimat (5)" },
                { id: "OPT_D", html: "Kalimat (6)" },
                { id: "OPT_E", html: "Kalimat (7)" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ingat fungsi tanda kurung (...) dalam EYD V: mengapit keterangan tambahan/penjelas yang kalau dihilangkan tidak merusak inti kalimat, atau mengapit padanan asing.</li>" +
                  '<li>Cek kalimat (5): <em>&ldquo;Ini (dipercaya) dapat menghasilkan tempe...&rdquo;</em>. Kata <em>dipercaya</em> adalah <span class="text-red-600 font-bold">bagian inti predikat</span>, bukan keterangan tambahan atau padanan asing!</li>' +
                  '<li>Sedangkan pada kalimat (1), (4), (6), dan (7), isi dalam kurung semuanya keterangan penjelas/padanan asing. Jawaban: <span class="text-red-600 font-bold">Kalimat (5) (Opsi C)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 14 -> W3-PBM-L3-02
        {
          item_id: "W3-PBM-L3-02",
          level: 3,
          topik: "Kalimat Efektif",
          subtopik: "Penyempurnaan Struktur Kalimat",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W3-PBM-L3-A",
          source_label: "TO-1 Prosus Inten (PBM No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kalimat (13) pada Wacana L3-A dapat disempurnakan dengan cara ...</p>",
              options: [
                { id: "OPT_A", html: "mengganti <em>mengeklaim</em> menjadi <em>mengklaim</em>." },
                { id: "OPT_B", html: "menambah kata <em>bahwa</em> setelah kata <em>mengeklaim</em>." },
                { id: "OPT_C", html: "menulis <em>Rhizopus</em> menjadi <em>rhizopus</em>." },
                { id: "OPT_D", html: "menulis <em>oligosporus</em> menjadi <em>Oligosporus</em>." },
                { id: "OPT_E", html: "menambah kata <em>yang</em> sebelum kata <em>bernama</em>." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek ejaan yang sudah benar dulu agar tidak terjebak: <em>mengeklaim</em> sudah baku (kata dasar satu suku kata <em>klaim</em> mendapat <em>menge-</em>), dan tata nama binomial <em>Rhizopus oligosporus</em> (genus kapital, spesies kecil) juga sudah benar!</li>" +
                  '<li>Setelah verba transitif <em>mengeklaim</em> diikuti anak kalimat (klausa) panjang, kalimat baku wajib memakai konjungsi penjelas <span class="text-red-600 font-bold">bahwa</span>: <em>&ldquo;Mereka bahkan mengeklaim bahwa orang yang menemukan...&rdquo;</em></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 15 -> W3-PBM-L3-03
        {
          item_id: "W3-PBM-L3-03",
          level: 3,
          topik: "Kepaduan Paragraf",
          subtopik: "Melengkapi Gagasan Rumpang",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W3-PBM-L3-A",
          source_label: "TO-1 Prosus Inten (PBM No. 2)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Agar sesuai dengan konteks Wacana L3-A, pernyataan yang paling tepat untuk melengkapi kalimat (11) adalah ...</p>",
              options: [
                { id: "OPT_A", html: "perajin tempe bisa dituntut oleh pemilik hak paten dari Jepang atau Amerika Serikat" },
                { id: "OPT_B", html: "para perajin tempe tidak bisa mendapatkan bahan baku kedelai" },
                { id: "OPT_C", html: "produksi mereka kalah dari Jepang dan Amerika Serikat dari segi kualitas dan higienitas" },
                { id: "OPT_D", html: "Jepang dan Amerika Serikat tidak suka dengan produksi dalam negeri" },
                { id: "OPT_E", html: "hak paten yang dimiliki Indonesia akan berbenturan dengan Jepang dan Amerika Serikat" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Baca kalimat tepat sebelumnya (kalimat 10): <em>&ldquo;Hal ini bisa menjadi bumerang bagi perajin tempe di Indonesia sehingga mereka harus berhati-hati ketika memproduksi tempe.&rdquo;</em></li>" +
                  '<li>Konsekuensi hukum paling logis jika hak paten tempe dikuasai AS dan Jepang adalah <span class="text-red-600 font-bold">perajin tempe bisa dituntut oleh pemilik hak paten dari Jepang atau Amerika Serikat</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 16 -> W3-PBM-L3-04
        {
          item_id: "W3-PBM-L3-04",
          level: 3,
          topik: "Kalimat Efektif",
          subtopik: "Perbaikan Kalimat Fragmen Berawal Konjungsi",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W3-PBM-L3-B",
          source_label: "TO-1 Prosus Inten (PBM No. 17)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kalimat manakah yang paling tepat sebagai perbaikan kalimat (3) pada Wacana L3-B?</p>",
              options: [
                { id: "OPT_A", html: "Serta, tidak lagi membutuhkan kontak fisik untuk menghancurkan harkat dan martabat manusia." },
                { id: "OPT_B", html: "Selain itu, yang tidak lagi membutuhkan kontak fisik untuk menghancurkan harkat dan martabat manusia." },
                { id: "OPT_C", html: "Bahkan, hal itu tidak lagi membutuhkan kontak fisik untuk menghancurkan harkat dan martabat manusia." },
                { id: "OPT_D", html: "Juga hal ini tidak lagi butuh kontak fisik untuk menghancurkan harkat dan martabat manusia." },
                { id: "OPT_E", html: "Yang tidak lagi membutuhkan kontak fisik untuk menghancurkan harkat dan martabat manusia." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kalimat (3) punya 2 kesalahan fatal: <span class="text-red-600 font-bold">diawali konjungsi intrakalimat &ldquo;Dan&rdquo;</span> dan <span class="text-red-600 font-bold">tidak memiliki Subjek</span>!</li>' +
                  "<li>Pengecoh lain tetap cacat: <em>Serta</em> (intrakalimat), <em>yang...</em> (fragmen tak bersubjek), dan <em>Juga... butuh</em> (nonformal).</li>" +
                  '<li>Perbaikan baku mengganti dengan konjungsi antarkalimat + menghadirkan Subjek jelas: <span class="text-red-600 font-bold">&ldquo;Bahkan, hal itu tidak lagi membutuhkan kontak fisik untuk menghancurkan harkat dan martabat manusia.&rdquo;</span></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 17 -> W3-PBM-L3-05
        {
          item_id: "W3-PBM-L3-05",
          level: 3,
          topik: "Diksi & Pemaknaan",
          subtopik: "Ungkapan Kontekstual",
          format: "PG_5",
          t_min: 10,
          t_soft: 60,
          shuffle: true,
          passage_id: "W3-PBM-L3-B",
          source_label: "TO-1 Prosus Inten (PBM No. 18)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Ungkapan yang paling tepat untuk melengkapi bagian rumpang <strong>[...]</strong> pada kalimat (7) Wacana L3-B adalah ...</p>",
              options: [
                { id: "OPT_A", html: "gila kekuasaan" },
                { id: "OPT_B", html: "degradasi moral" },
                { id: "OPT_C", html: "kemunduran etik" },
                { id: "OPT_D", html: "puncak gunung es" },
                { id: "OPT_E", html: "pengempisan nilai" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kunci emas ada tepat di lanjutan kalimat (7): <span class="text-red-600 font-bold">&ldquo;yang menampilkan masalah kecil saja dari masalah yang kian mengkhawatirkan di tingkat nasional.&rdquo;</span></li>' +
                  '<li>Metafora baku yang bermakna &ldquo;kasus yang tampak di permukaan hanya sebagian kecil dari masalah besar yang tersembunyi&rdquo; adalah <span class="text-red-600 font-bold">puncak gunung es</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 18 -> W3-PBM-L3-06 (Soal Mandiri — passage_id: "")
        {
          item_id: "W3-PBM-L3-06",
          level: 3,
          topik: "Kepaduan Paragraf",
          subtopik: "Pengurutan Kalimat Paragraf Eksposisi",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PBM No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan lima kalimat berikut!</p>" +
                '<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 my-2.5 space-y-1.5 text-sm">' +
                  "<p>(1) Paragraf eksposisi tidak memiliki kemampuan mengubah pola pikir, pilihan, dan pendapat pembaca.</p>" +
                  "<p>(2) Ciri khas dari paragraf eksposisi adalah sifat penjelasan yang objektif.</p>" +
                  "<p>(3) Selain itu, sifat objektif dan kredibel yang digunakan dalam penyusunan paragraf eksposisi harus netral dan berisi fakta yang bisa dibuktikan.</p>" +
                  "<p>(4) Jenis paragraf ini juga tidak memberi pengaruh apa pun kepada pembaca.</p>" +
                  "<p>(5) Penjelasan yang ada di dalam jenis paragraf ini sesuai dengan data yang dihimpun di lapangan.</p>" +
                "</div>" +
                "<p>Jika kalimat-kalimat tersebut disusun menjadi paragraf yang padu, urutan yang tepat adalah ...</p>",
              options: [
                { id: "OPT_A", html: "2-5-3-1-4" },
                { id: "OPT_B", html: "2-3-1-5-4" },
                { id: "OPT_C", html: "2-5-1-4-3" },
                { id: "OPT_D", html: "2-1-3-5-4" },
                { id: "OPT_E", html: "2-4-5-3-1" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Kalimat utama (definisi ciri khas) = (2) (&ldquo;sifat penjelasan yang objektif&rdquo;).</li>" +
                  "<li>Langsung dijelaskan oleh (5) (&ldquo;Penjelasan... sesuai data di lapangan&rdquo;), lalu diperkuat oleh (3) (&ldquo;Selain itu, sifat objektif dan kredibel...&rdquo;).</li>" +
                  '<li>Ditutup dengan batasan dampaknya pada pembaca: (1) (&ldquo;tidak memiliki kemampuan mengubah...&rdquo;) diikuti (4) (&ldquo;juga tidak memberi pengaruh...&rdquo;). Urutan: <span class="text-red-600 font-bold">2-5-3-1-4</span>.</li>' +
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
        // No. 19 -> W3-PBM-L4-01 (ISIAN_ANGKA)
        {
          item_id: "W3-PBM-L4-01",
          level: 4,
          topik: "Ejaan & Tanda Baca",
          subtopik: "Identifikasi Kesalahan Tanda Koma",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 70,
          shuffle: false,
          passage_id: "W3-PBM-L4-A",
          source_label: "TO-1 Prosus Inten (PBM No. 8)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Penggunaan tanda koma yang salah dalam paragraf pertama Wacana L4-A (karena memisahkan subjek dan predikat secara langsung) terletak pada kalimat nomor ... <em>(Ketik hanya 1 angka bulat tanpa tanda kurung atau spasi)</em></p>",
              inputPlaceholder: "Ketik 1 angka nomor kalimat...",
              ansB64: _e("5"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Periksa setiap koma di kalimat (1)&ndash;(7) paragraf pertama.</li>" +
                  '<li>Pada kalimat (5): <em>&ldquo;BGN, dibentuk oleh Presiden...&rdquo;</em> &mdash; <span class="text-red-600 font-bold">tanda koma tepat di antara Subjek (<em>BGN</em>) dan Predikat (<em>dibentuk</em>) adalah larangan mutlak dalam EYD V</span>!</li>' +
                  '<li>Maka nomor kalimat yang salah tanda komanya adalah <span class="text-red-600 font-bold">5</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 20 -> W3-PBM-L4-02
        {
          item_id: "W3-PBM-L4-02",
          level: 4,
          topik: "Kepaduan Paragraf",
          subtopik: "Konjungsi Antarkalimat",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W3-PBM-L4-A",
          source_label: "TO-1 Prosus Inten (PBM No. 10)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kata atau ungkapan penghubung yang paling tepat untuk melengkapi bagian rumpang <strong>[...]</strong> pada awal kalimat (10) Wacana L4-A adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Tetapi" },
                { id: "OPT_B", html: "Sementara itu" },
                { id: "OPT_C", html: "Oleh karena itu" },
                { id: "OPT_D", html: "Dengan demikian" },
                { id: "OPT_E", html: "Selain itu" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Bandingkan isi kalimat (8)&ndash;(9) (respons positif 70% puas) dengan kalimat (10)&ndash;(11) (perbedaan temuan survei lain yang menyoroti ketidakpercayaan 61%).</li>" +
                  '<li>Hubungannya adalah pembanding/peralihan sisi lain antarkalimat! Awas jebakan: <em>Tetapi</em> adalah konjungsi intrakalimat, tidak boleh dipakai di awal kalimat baku.</li>' +
                  '<li>Konjungsi antarkalimat baku yang paling tepat adalah <span class="text-red-600 font-bold">Sementara itu</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 21 -> W3-PBM-L4-03 (shuffle: false karena opsi urut nomor kalimat)
        {
          item_id: "W3-PBM-L4-03",
          level: 4,
          topik: "Kepaduan Paragraf",
          subtopik: "Penempatan Kalimat Sisipan",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: false,
          passage_id: "W3-PBM-L4-A",
          source_label: "TO-1 Prosus Inten (PBM No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kalimat berikut perlu dimasukkan ke dalam paragraf kedua Wacana L4-A:</p>" +
                '<p class="italic bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 my-2">&ldquo;Ini yang harus menjadi catatan kritis bahwa program ini harus terus dievaluasi sehingga tidak terjadi dampak negatif terhadap stabilitas ekonomi dan sosial-politik.&rdquo;</p>' +
                "<p>Kalimat tersebut paling tepat ditempatkan tepat setelah kalimat nomor ...</p>",
              options: [
                { id: "OPT_A", html: "(7)" },
                { id: "OPT_B", html: "(8)" },
                { id: "OPT_C", html: "(9)" },
                { id: "OPT_D", html: "(10)" },
                { id: "OPT_E", html: "(11)" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cari kata rujukan di awal kalimat sisipan: <em>&ldquo;Ini yang harus menjadi catatan kritis...&rdquo;</em></li>" +
                  '<li>Apa masalah kritis yang dimaksud &ldquo;Ini&rdquo;? Yaitu fakta <span class="text-red-600 font-bold">61% responden tidak memercayai tata kelola anggaran MBG karena indikasi korupsi pada kalimat (11)</span>!</li>' +
                  '<li>Selain itu, kalimat ini berfungsi sebagai simpulan evaluasi penutup paragraf $\\rightarrow$ paling tepat setelah <span class="text-red-600 font-bold">kalimat (11) (Opsi E)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 22 -> W3-PBM-L4-04
        {
          item_id: "W3-PBM-L4-04",
          level: 4,
          topik: "Diksi & Pemaknaan",
          subtopik: "Melengkapi Dua Rumpang Kolokasi",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W3-PBM-L4-B",
          source_label: "TO-1 Prosus Inten (PBM No. 11)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Pasangan kata yang paling tepat untuk melengkapi dua bagian rumpang <strong>[...]</strong> pada kalimat (4) Wacana L4-B secara berurutan adalah ...</p>",
              options: [
                { id: "OPT_A", html: "keras; hasil" },
                { id: "OPT_B", html: "runcing; pendapatan" },
                { id: "OPT_C", html: "lancip; produk" },
                { id: "OPT_D", html: "tajam; tangkapan" },
                { id: "OPT_E", html: "pipih; ikan" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Uji kolokasi rumpang pertama: sifat sirip yang sanggup menyobek/merusak jaring nelayan adalah <span class="text-red-600 font-bold">tajam</span>.</li>' +
                  '<li>Uji kolokasi rumpang kedua: karena jaring rusak dan ikan lokal menyusut, yang langsung menurun dari aktivitas melaut/menjaring adalah hasil <span class="text-red-600 font-bold">tangkapan</span> nelayan.</li>' +
                  '<li>Pasangan paling tepat: <span class="text-red-600 font-bold">tajam; tangkapan</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 23 -> W3-PBM-L4-05 (PGK_TABEL 4 Baris Benar/Salah)
        {
          item_id: "W3-PBM-L4-05",
          level: 4,
          topik: "Ejaan & Tanda Baca",
          subtopik: "Evaluasi Kaidah Kebahasaan Teks",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 90,
          shuffle: true,
          passage_id: "W3-PBM-L4-B",
          source_label: "Pengembangan HOTS PBM SNBT",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Tentukan apakah setiap pernyataan penyuntingan mengenai Wacana L4-B berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Penulisan singkatan <em>No.</em> diikuti tanda titik pada kalimat (1) sudah sesuai dengan kaidah EYD V."
                },
                {
                  id: "R2",
                  html: "Kata <em>invasif</em> pada kalimat (1) merupakan bentuk tidak baku yang seharusnya ditulis <em>infasip</em>."
                },
                {
                  id: "R3",
                  html: "Penggunaan tanda koma sebelum kata <em>serta</em> pada kalimat (3) sudah tepat untuk memisahkan unsur perincian lebih dari dua."
                },
                {
                  id: "R4",
                  html: "Penulisan gabungan kata <em>keanekaragaman</em> pada kalimat (5) ditulis serangkai karena mendapat awalan dan akhiran sekaligus."
                }
              ],
              ansB64: _e("1B-2S-3B-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> Singkatan umum 2 huruf seperti <em>No.</em> (Nomor) wajib diakhiri 1 tanda titik.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Salah</span>):</strong> <em>invasif</em> justru <span class="text-red-600 font-bold">sudah baku di KBBI</span> (berasal dari <em>invasive</em>), bukan <em>infasip</em>!</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> Perincian 3 unsur wajib memakai koma sebelum kata penghubung terakhir (<em>serta/dan</em>).</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Gabungan kata <em>aneka ragam</em> mendapat konfiks <em>ke-an</em> sekaligus wajib serangkai: <em>keanekaragaman</em>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 24 -> W3-PBM-L4-06 (Soal Mandiri — ISIAN_ANGKA, QC Bolding di semua kalimat 1–5!)
        {
          item_id: "W3-PBM-L4-06",
          level: 4,
          topik: "Ejaan & Tanda Baca",
          subtopik: "Identifikasi Salah Ejaan Serapan",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 75,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PBM No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan lima kalimat berikut!</p>" +
                '<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 my-2.5 space-y-1.5 text-sm">' +
                  "<p>(1) Rangkaian diskusi kampus membahas keamanan ruang <strong>digital</strong> bagi mahasiswa baru.</p>" +
                  "<p>(2) Budaya <strong>objektifikasi</strong> tubuh kerap dinormalisasi dalam tayangan media populer.</p>" +
                  "<p>(3) Banyak <strong>penyintas</strong> merasa enggan melaporkan pengalaman buruk karena takut disalahkan.</p>" +
                  "<p>(4) Langgengnya kultur <strong>patriaki</strong> menjadi salah satu alasan utama ketimpangan gender.</p>" +
                  "<p>(5) Perguruan tinggi wajib menyediakan satuan tugas pencegahan kekerasan secara <strong>independen</strong>.</p>" +
                "</div>" +
                "<p>Kalimat yang memuat kata bercetak tebal dengan penulisan ejaan <strong>tidak baku</strong> menurut KBBI terdapat pada kalimat nomor ... <em>(Ketik hanya 1 angka bulat tanpa tanda kurung atau spasi)</em></p>",
              inputPlaceholder: "Ketik 1 angka nomor kalimat...",
              ansB64: _e("4"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek tiap kata serapan: <em>digital</em> (1), <em>objektifikasi</em> (2), <em>penyintas</em> (3), dan <em>independen</em> (5) seluruhnya sudah baku di KBBI.</li>" +
                  '<li>Cek penulisan kata bercetak tebal pada kalimat (4): <span class="text-red-600 font-bold"><em>patriaki</em> kurang satu huruf <em>r</em></span>! Bentuk baku menurut KBBI adalah <span class="text-red-600 font-bold">patriarki</span> (mengikuti unsur serapan <em>-arki</em> seperti <em>hierarki</em>, <em>monarki</em>).</li>' +
                  '<li>Maka jawabannya adalah nomor <span class="text-red-600 font-bold">4</span>.</li>' +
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
        // No. 25 -> W3-PBM-L5-01
        {
          item_id: "W3-PBM-L5-01",
          level: 5,
          topik: "Kalimat Efektif",
          subtopik: "Kesamaan Makna (Parafrasa) Kalimat Kompleks",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: true,
          passage_id: "W3-PBM-L5-A",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PBM No. 19)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kalimat manakah yang memiliki makna yang sama dengan kalimat (3) pada Wacana L5-A?</p>",
              options: [
                { id: "OPT_A", html: "Korban penipuan digital selalu gagal menjaga data pribadinya sehingga wajar disalahkan masyarakat." },
                { id: "OPT_B", html: "Sebagian masyarakat malah kerap menyalahkan pihak bank yang dianggap lalai melindungi kerahasiaan nasabah." },
                { id: "OPT_C", html: "Dalam kasus tertentu, korban penipuan kerap disalahkan oleh sebagian masyarakat karena dinilai lalai menjaga kerahasiaan data pribadinya." },
                { id: "OPT_D", html: "Sebagian masyarakat enggan melaporkan kasus penipuan karena data pribadi korban tidak dapat dijaga dengan baik." },
                { id: "OPT_E", html: "Korban penipuan sering menyalahkan sebagian masyarakat yang lalai menjaga keamanan sistem perbankan digital." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah kalimat (3) dari bentuk aktif ke pasif tanpa mengubah pelaku maupun nuansa (<em>sebagian masyarakat</em>, <em>kerap</em>, <em>dianggap/dinilai lalai</em>).</li>" +
                  "<li>Pelaku menyalahkan = <em>sebagian masyarakat</em>; yang disalahkan = <em>korban penipuan</em>; alasannya = <em>dinilai lalai menjaga kerahasiaan data pribadinya</em>.</li>" +
                  '<li>Pengecoh lain memvonis korban (&ldquo;selalu gagal, wajar disalahkan&rdquo;) atau menukar pelaku. Parafrasa paling presisi: <span class="text-red-600 font-bold">&ldquo;Dalam kasus tertentu, korban penipuan kerap disalahkan oleh sebagian masyarakat karena dinilai lalai menjaga kerahasiaan data pribadinya.&rdquo;</span></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 26 -> W3-PBM-L5-02 (PGK_TABEL 4 Baris Benar/Salah)
        {
          item_id: "W3-PBM-L5-02",
          level: 5,
          topik: "Ejaan & Tanda Baca",
          subtopik: "Audit Kaidah EYD V Lanjutan",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 95,
          shuffle: true,
          passage_id: "W3-PBM-L5-A",
          source_label: "Pengembangan HOTS PBM SNBT",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Tentukan apakah setiap pernyataan audit kebahasaan EYD V mengenai Wacana L5-A berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Penggunaan tanda pisah (&mdash;) mengapit keterangan sisipan pada kalimat (2) sudah tepat sesuai EYD V."
                },
                {
                  id: "R2",
                  html: "Kata <em>mengeksploitasi</em> pada kalimat (2) sudah benar karena gugus konsonan <em>ks-</em> pada <em>eksploitasi</em> tidak luluh."
                },
                {
                  id: "R3",
                  html: "Kata <em>autentikasi</em> pada kalimat (4) merupakan bentuk baku yang tepat (bukan <em>otentikasi</em>)."
                },
                {
                  id: "R4",
                  html: "Penggunaan tanda titik koma (;) sebelum konjungsi antarkalimat <em>namun</em> pada kalimat (1) tidak perlu diperbaiki karena <em>namun</em> boleh menghubungkan klausa intrakalimat."
                }
              ],
              ansB64: _e("1B-2B-3B-4S"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> Tanda pisah (&mdash;) tepat dipakai mengapit aposisi/sisipan penjelasan tanpa spasi.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Benar</span>):</strong> Awalan vokal <em>e-</em> pada <em>eksploitasi</em> mendapat <em>meng-</em> $\\rightarrow$ <em>mengeksploitasi</em> (baku).</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> Sesuai KBBI, bentuk baku adalah <em>autentik / autentikasi</em> (bukan <em>otentik</em>).</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Salah</span>):</strong> Kata <em>namun</em> adalah <span class="text-red-600 font-bold">konjungsi antarkalimat</span> (seharusnya didahului tanda titik &lsquo;.&rsquo;, bukan titik koma &lsquo;;&rsquo;; jika intrakalimat harus memakai &lsquo;, tetapi&rsquo;).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 27 -> W3-PBM-L5-03 (ISIAN_ANGKA)
        {
          item_id: "W3-PBM-L5-03",
          level: 5,
          topik: "Kalimat Efektif",
          subtopik: "Identifikasi Kerancuan Konjungsi Ganda",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 75,
          shuffle: false,
          passage_id: "W3-PBM-L5-A",
          source_label: "Pengembangan HOTS PBM SNBT",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Di dalam Wacana L5-A terdapat satu kalimat tidak efektif karena memasangkan kata penghubung <em>untuk ..., maka ...</em> secara berlebihan. Kalimat yang dimaksud adalah kalimat nomor ... <em>(Ketik hanya 1 angka bulat tanpa tanda kurung atau spasi)</em></p>",
              inputPlaceholder: "Ketik 1 angka nomor kalimat...",
              ansB64: _e("4"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek kalimat (4): <em>&ldquo;Untuk mengantisipasi risiko tersebut, maka perbankan nasional wajib...&rdquo;</em></li>" +
                  '<li>Keterangan tujuan di awal kalimat (<em>Untuk...,</em>) langsung diikuti Subjek induk kalimat (<em>perbankan nasional</em>) <span class="text-red-600 font-bold">tanpa kata &ldquo;maka&rdquo;</span>!</li>' +
                  '<li>Jadi nomor kalimat yang tidak efektif adalah <span class="text-red-600 font-bold">4</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 28 -> W3-PBM-L5-04 (shuffle: false karena opsi urut nomor kalimat)
        {
          item_id: "W3-PBM-L5-04",
          level: 5,
          topik: "Kepaduan Paragraf",
          subtopik: "Penempatan Kalimat Sisipan Berrujukan",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "W3-PBM-L5-B",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PBM No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kalimat berikut hendak disisipkan ke dalam Wacana L5-B agar alur transisi gagasan menjadi mulus:</p>" +
                '<p class="italic bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 my-2">&ldquo;Sayangnya, kedua fungsi ekologis dan ekonomis tersebut kini berada di bawah tekanan serius akibat pemanasan global.&rdquo;</p>' +
                "<p>Kalimat tersebut paling tepat diletakkan tepat setelah kalimat nomor ...</p>",
              options: [
                { id: "OPT_A", html: "(1)" },
                { id: "OPT_B", html: "(2)" },
                { id: "OPT_C", html: "(3)" },
                { id: "OPT_D", html: "(4)" },
                { id: "OPT_E", html: "(5)" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Bedah rujukan di kalimat sisipan: <em>&ldquo;kedua fungsi ekologis dan ekonomis tersebut&rdquo;</em> merujuk pada <span class="text-red-600 font-bold">kalimat (1)</span> (fungsi ekologis pelindung abrasi) DAN <span class="text-red-600 font-bold">kalimat (2)</span> (fungsi ekonomis habitat ikan).</li>' +
                  "<li>Lalu frasa <em>&ldquo;tekanan serius akibat pemanasan global&rdquo;</em> menjadi jembatan langsung menuju kalimat (3) (kenaikan suhu laut $\\rightarrow$ pemutihan karang)!</li>" +
                  '<li>Maka posisi paling presisi adalah tepat setelah <span class="text-red-600 font-bold">kalimat (2) (Opsi B)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 29 -> W3-PBM-L5-05
        {
          item_id: "W3-PBM-L5-05",
          level: 5,
          topik: "Kalimat Efektif",
          subtopik: "Penyempurnaan Struktur Subjek Berpreposisi",
          format: "PG_5",
          t_min: 10,
          t_soft: 80,
          shuffle: true,
          passage_id: "W3-PBM-L5-B",
          source_label: "Pengembangan HOTS PBM SNBT",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kalimat (5) pada Wacana L5-B tidak baku karena subjek kalimatnya terhalang oleh kata depan <em>bagi</em>. Perbaikan yang paling efektif untuk kalimat (5) adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Oleh karena itu, untuk pemerintah daerah dan komunitas nelayan harus berkolaborasi dalam membangun zona larang tangkap serta memulihkan terumbu karang." },
                { id: "OPT_B", html: "Oleh karena itu, pemerintah daerah dan komunitas nelayan harus berkolaborasi dalam membangun zona larang tangkap serta pemulihan terumbu karang." },
                { id: "OPT_C", html: "Oleh karena itu, pemerintah daerah dan komunitas nelayan harus berkolaborasi dalam membangun zona larang tangkap serta memulihkan terumbu karang." },
                { id: "OPT_D", html: "Oleh karena itu, bagi pemerintah daerah dan komunitas nelayan wajib berkolaborasi dalam pembangunan zona larang tangkap serta pemulihan terumbu karang." },
                { id: "OPT_E", html: "Sehingga pemerintah daerah dan komunitas nelayan harus berkolaborasi dalam membangun zona larang tangkap serta memulihkan terumbu karang." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hilangkan kata depan <span class="text-red-600 font-bold">&ldquo;bagi&rdquo;</span> di depan subjek (<em>pemerintah daerah dan komunitas nelayan</em>).</li>' +
                  "<li>Cek jebakan lain: <em>untuk</em> tetap preposisi, <em>membangun... serta pemulihan</em> tidak paralel, <em>bagi</em> masih ada, dan <em>Sehingga</em> tidak boleh mengawali kalimat baku.</li>" +
                  '<li>Perbaikan yang menghapus <em>bagi</em> sekaligus menjaga paralelisme verba (<span class="text-red-600 font-bold">membangun ... serta memulihkan</span>): <em>&ldquo;Oleh karena itu, pemerintah daerah dan komunitas nelayan harus berkolaborasi dalam membangun zona larang tangkap serta memulihkan terumbu karang.&rdquo;</em></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 30 -> W3-PBM-L5-06 (Soal Mandiri — passage_id: "")
        {
          item_id: "W3-PBM-L5-06",
          level: 5,
          topik: "Kepaduan Paragraf",
          subtopik: "Pengurutan Paragraf Argumentatif Kompleks",
          format: "PG_5",
          t_min: 10,
          t_soft: 90,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PBM No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan lima kalimat berikut!</p>" +
                '<div class="rounded-xl bg-slate-50 border border-slate-200 p-4 my-2.5 space-y-1.5 text-sm">' +
                  "<p>(1) Akibatnya, biaya logistik perjalanan pekerja dari kawasan penyangga menuju pusat kota terus membengkak setiap tahun.</p>" +
                  "<p>(2) Integrasi moda kereta komuter dan bus pengumpan menawarkan solusi nyata untuk memangkas ketergantungan tersebut.</p>" +
                  "<p>(3) Pertumbuhan jumlah kendaraan pribadi di kota metropolitan jauh melampaui kapasitas pembangunan ruas jalan baru.</p>" +
                  "<p>(4) Dengan demikian, perbaikan konektivitas transportasi publik bukan sekadar proyek infrastruktur, melainkan investasi efisiensi ekonomi perkotaan.</p>" +
                  "<p>(5) Ketimpangan ini diperparah oleh minimnya rute angkutan pengumpan yang menjangkau permukiman padat penduduk.</p>" +
                "</div>" +
                "<p>Urutan yang paling tepat agar kelima kalimat tersebut membentuk paragraf yang kohesif dan logis adalah ...</p>",
              options: [
                { id: "OPT_A", html: "3-1-5-2-4" },
                { id: "OPT_B", html: "3-5-1-2-4" },
                { id: "OPT_C", html: "5-3-1-2-4" },
                { id: "OPT_D", html: "3-5-2-1-4" },
                { id: "OPT_E", html: "2-3-5-1-4" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Kalimat pembuka (masalah utama) = (3) (kendaraan pribadi melampaui kapasitas jalan).</li>" +
                  "<li>Langsung dirujuk oleh (5) (&ldquo;Ketimpangan ini&rdquo; diperparah minimnya angkutan pengumpan), lalu memunculkan dampak di (1) (&ldquo;Akibatnya&rdquo;, biaya logistik membengkak).</li>" +
                  '<li>Disusul solusi di (2) (&ldquo;memangkas ketergantungan tersebut&rdquo;) dan ditutup simpulan di (4) (&ldquo;Dengan demikian&rdquo;). Urutan paling kohesif: <span class="text-red-600 font-bold">3-5-1-2-4</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ]
    }
  };
})();
// END_OF_QUESTIONS_W3_PBM_VERIFIED