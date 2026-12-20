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

  window.LATIHAN_BANK["W1_PU"] = {
    week_id: "W1",
    subtes: "PU",
    subtes_name: "Penalaran Umum",
    levels: {
      /* ======================================================================
         LEVEL 1 — FONDASI SANGAT DASAR (No. 1 s.d. No. 6)
      ====================================================================== */
      1: [
        // No. 1 -> W1-PU-L1-01
        {
          item_id: "W1-PU-L1-01",
          level: 1,
          topik: "Penalaran Deduktif",
          subtopik: "Ekuivalensi Logika & Kontraposisi Implikasi",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan pernyataan berikut!</p>" +
                "<p><em>\"Jika hujan turun deras sepanjang sore, maka lapangan upacara menjadi becek.\"</em></p>" +
                "<p>Pernyataan yang ekuivalen secara logika dengan pernyataan di atas adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Jika hujan tidak turun deras sepanjang sore, maka lapangan upacara tidak menjadi becek." },
                { id: "OPT_B", html: "Jika lapangan upacara menjadi becek, maka hujan turun deras sepanjang sore." },
                { id: "OPT_C", html: "Jika lapangan upacara tidak menjadi becek, maka hujan tidak turun deras sepanjang sore." },
                { id: "OPT_D", html: "Hujan turun deras sepanjang sore dan lapangan upacara tidak menjadi becek." },
                { id: "OPT_E", html: "Hujan tidak turun deras sepanjang sore atau lapangan upacara tidak menjadi becek." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Misalkan $P$: hujan turun deras sepanjang sore, dan $Q$: lapangan upacara menjadi becek.</li>" +
                  '<li>Ingat rumus wajib ekuivalensi (kontraposisi): <span class="text-red-600 font-bold">$P \\rightarrow Q \\equiv \\sim Q \\rightarrow \\sim P$</span> (balik posisi lalu tambahkan kata "tidak").</li>' +
                  '<li>Jadi hasilnya: <span class="text-red-600 font-bold">"Jika lapangan upacara tidak menjadi becek, maka hujan tidak turun deras sepanjang sore."</span></li>' +
                  '<li>Hati-hati jebakan: hanya menambahkan "tidak" tanpa dibalik (invers) atau hanya dibalik tanpa "tidak" (konvers) keduanya tidak ekuivalen.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 2 -> W1-PU-L1-02
        {
          item_id: "W1-PU-L1-02",
          level: 1,
          topik: "Penalaran Deduktif",
          subtopik: "Negasi Pernyataan Berkuantor & Silogisme Kategorial",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 6)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Negasi dari pernyataan <em>\"Semua siswa kelas XII membawa kartu identitas ujian\"</em> adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Semua siswa kelas XII tidak membawa kartu identitas ujian." },
                { id: "OPT_B", html: "Ada siswa kelas XII yang tidak membawa kartu identitas ujian." },
                { id: "OPT_C", html: "Tidak ada siswa kelas XII yang membawa kartu identitas ujian." },
                { id: "OPT_D", html: "Sebagian siswa kelas XII membawa kartu identitas ujian." },
                { id: "OPT_E", html: "Semua siswa yang membawa kartu identitas ujian adalah siswa kelas XII." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat rumus negasi kuantor: Negasi dari "Semua $A$ bersifat $B$" adalah <span class="text-red-600 font-bold">"Ada/Sebagian $A$ yang TIDAK bersifat $B$"</span>.</li>' +
                  '<li>Cukup ada 1 orang saja yang lupa membawa kartu identitas, pernyataan "Semua" sudah langsung salah.</li>' +
                  '<li>Maka negasinya adalah <span class="text-red-600 font-bold">"Ada siswa kelas XII yang tidak membawa kartu identitas ujian."</span></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 3 -> W1-PU-L1-03
        {
          item_id: "W1-PU-L1-03",
          level: 1,
          topik: "Penalaran Induktif",
          subtopik: "Penarikan Simpulan & Evaluasi Argumen Berbasis Data",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Dalam sebuah percobaan biologi selama dua minggu, 20 tanaman tomat di Kelompok A disiram air tawar dan hanya 2 tanaman yang layu. Sementara itu, 20 tanaman tomat di Kelompok B disiram air berkadar garam tinggi dan sebanyak 16 tanaman menjadi layu.</p>" +
                "<p>Berdasarkan hasil percobaan tersebut, simpulan yang paling sesuai adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Air tawar menjamin 100% tanaman tomat tidak akan pernah layu." },
                { id: "OPT_B", html: "Semua tanaman di kebun akan mati seketika jika terkena sedikit garam." },
                { id: "OPT_C", html: "Kelompok A memiliki lebih banyak buah tomat dibandingkan Kelompok B." },
                { id: "OPT_D", html: "Penyiraman dengan air berkadar garam tinggi cenderung meningkatkan risiko tanaman tomat menjadi layu." },
                { id: "OPT_E", html: "Tanaman tomat di Kelompok B membutuhkan pupuk tambahan agar tidak layu." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Bandingkan data kedua kelompok: air tawar hanya <span class="text-red-600 font-bold">$2/20$ ($10\\%$) layu</span>, sedangkan air garam tinggi melonjak ke <span class="text-red-600 font-bold">$16/20$ ($80\\%$) layu</span>.</li>' +
                  '<li>Buang opsi yang terlalu ekstrem atau mengarang di luar data: "100%" (padahal 2 layu), "semua tanaman mati seketika", serta bahasan buah maupun pupuk yang tidak disebut teks.</li>' +
                  '<li>Simpulan yang aman dan pas dengan data adalah <span class="text-red-600 font-bold">"Penyiraman dengan air berkadar garam tinggi cenderung meningkatkan risiko tanaman tomat menjadi layu"</span> (memakai kata moderat "cenderung meningkatkan risiko").</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 4 -> W1-PU-L1-04 (Kuantitatif Bervarian A & B)
        {
          item_id: "W1-PU-L1-04",
          level: 1,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pecahan, Persentase Bertahap, & Proporsi",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 25)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Dalam sebuah aula sekolah, sebanyak $25\\%$ dari seluruh kursi sedang dipakai oleh panitia, yaitu sebanyak $40$ kursi. Berapakah banyak kursi yang setara dengan $50\\%$ dari seluruh kursi di aula tersebut?</p>",
              options: [
                { id: "OPT_A", html: "60 kursi" },
                { id: "OPT_B", html: "70 kursi" },
                { id: "OPT_C", html: "80 kursi" },
                { id: "OPT_D", html: "120 kursi" },
                { id: "OPT_E", html: "160 kursi" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Gunakan trik perbandingan langsung tanpa ribet mencari total dulu: <span class="text-red-600 font-bold">$\\text{Ditanya} = \\frac{\\%\\text{ ditanya}}{\\%\\text{ diketahui}} \\times \\text{nilai diketahui}$</span>.</li>' +
                  '<li>Substitusikan data soal: $\\frac{50\\%}{25\\%} \\times 40 = 2 \\times 40 =$ <span class="text-red-600 font-bold">$80$ kursi</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Dalam sebuah aula sekolah, sebanyak $20\\%$ dari seluruh kursi sedang dipakai oleh panitia, yaitu sebanyak $30$ kursi. Berapakah banyak kursi yang setara dengan $60\\%$ dari seluruh kursi di aula tersebut?</p>",
              options: [
                { id: "OPT_A", html: "60 kursi" },
                { id: "OPT_B", html: "75 kursi" },
                { id: "OPT_C", html: "90 kursi" },
                { id: "OPT_D", html: "120 kursi" },
                { id: "OPT_E", html: "150 kursi" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Gunakan trik perbandingan langsung tanpa ribet mencari total dulu: <span class="text-red-600 font-bold">$\\text{Ditanya} = \\frac{\\%\\text{ ditanya}}{\\%\\text{ diketahui}} \\times \\text{nilai diketahui}$</span>.</li>' +
                  '<li>Substitusikan data soal: $\\frac{60\\%}{20\\%} \\times 30 = 3 \\times 30 =$ <span class="text-red-600 font-bold">$90$ kursi</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 5 -> W1-PU-L1-05 (Kuantitatif Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W1-PU-L1-05",
          level: 1,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pola Bilangan & Deret",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 50,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 24)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan barisan bilangan yang mengikuti pola operasi berulang berikut:</p>" +
                '<p class="text-center font-bold text-base tracking-wide py-1">$5,\\; 10,\\; 8,\\; 16,\\; 14,\\; x$</p>' +
                "<p>Nilai bilangan bulat $x$ yang tepat untuk melengkapi barisan tersebut adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik angka bulat tanpa spasi",
              ansB64: _e("28"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek perubahan tiap langkah dari kiri ke kanan: $5 \\rightarrow 10\\;(\\times 2)$, $10 \\rightarrow 8\\;(-2)$, $8 \\rightarrow 16\\;(\\times 2)$, $16 \\rightarrow 14\\;(-2)$.</li>" +
                  '<li>Pola berulangnya jelas: <span class="text-red-600 font-bold">$\\times 2,\\; -2,\\; \\times 2,\\; -2,\\; \\dots$</span></li>' +
                  '<li>Langkah terakhir adalah $\\times 2$, sehingga $x = 14 \\times 2 =$ <span class="text-red-600 font-bold">$28$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Perhatikan barisan bilangan yang mengikuti pola operasi berulang berikut:</p>" +
                '<p class="text-center font-bold text-base tracking-wide py-1">$6,\\; 12,\\; 9,\\; 18,\\; 15,\\; x$</p>' +
                "<p>Nilai bilangan bulat $x$ yang tepat untuk melengkapi barisan tersebut adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik angka bulat tanpa spasi",
              ansB64: _e("30"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek perubahan tiap langkah dari kiri ke kanan: $6 \\rightarrow 12\\;(\\times 2)$, $12 \\rightarrow 9\\;(-3)$, $9 \\rightarrow 18\\;(\\times 2)$, $18 \\rightarrow 15\\;(-3)$.</li>" +
                  '<li>Pola berulangnya jelas: <span class="text-red-600 font-bold">$\\times 2,\\; -3,\\; \\times 2,\\; -3,\\; \\dots$</span></li>' +
                  '<li>Langkah terakhir adalah $\\times 2$, sehingga $x = 15 \\times 2 =$ <span class="text-red-600 font-bold">$30$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 6 -> W1-PU-L1-06
        {
          item_id: "W1-PU-L1-06",
          level: 1,
          topik: "Penalaran Deduktif",
          subtopik: "Ekuivalensi Logika & Kontraposisi Implikasi",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Jika daya baterai ponsel berada di bawah $10\\%$, maka mode hemat daya menyala otomatis. Saat ini daya baterai ponsel milik Raka tersisa $7\\%$.</p>" +
                "<p>Simpulan yang pasti benar berdasarkan informasi di atas adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Mode hemat daya pada ponsel milik Raka menyala otomatis." },
                { id: "OPT_B", html: "Ponsel milik Raka tidak dapat digunakan untuk membuka aplikasi apa pun." },
                { id: "OPT_C", html: "Mode hemat daya pada ponsel Raka hanya menyala jika ponsel sedang diisi ulang." },
                { id: "OPT_D", html: "Daya baterai ponsel milik Raka pasti segera mencapai 0% dalam lima menit." },
                { id: "OPT_E", html: "Mode hemat daya pada ponsel milik Raka tidak menyala otomatis." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Aturan soal: Jika baterai $\\lt 10\\%$ ($P$), maka mode hemat daya menyala otomatis ($Q$).</li>" +
                  "<li>Fakta saat ini: baterai Raka $7\\%$ (artinya syarat $P$ terpenuhi karena $7\\% \\lt 10\\%$).</li>" +
                  '<li>Pakai rumus <span class="text-red-600 font-bold">Modus Ponens: $P \\rightarrow Q$ dan $P$ terjadi $\\implies$ pasti $Q$</span>. Jadi <span class="text-red-600 font-bold">mode hemat daya pada ponsel milik Raka menyala otomatis</span>.</li>' +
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
        // No. 7 -> W1-PU-L2-01
        {
          item_id: "W1-PU-L2-01",
          level: 2,
          topik: "Penalaran Deduktif",
          subtopik: "Ekuivalensi Logika & Kontraposisi Implikasi",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan pernyataan berikut!</p>" +
                "<p><em>\"Jika seorang peserta terlambat menyerahkan laporan praktikum, maka ia mendapat pengurangan nilai dan tidak berhak mengikuti kuis bonus.\"</em></p>" +
                "<p>Pernyataan yang senilai (ekuivalen) dengan pernyataan di atas adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Jika seorang peserta tidak terlambat menyerahkan laporan, maka ia tidak mendapat pengurangan nilai dan berhak mengikuti kuis bonus." },
                { id: "OPT_B", html: "Jika seorang peserta tidak mendapat pengurangan nilai dan berhak mengikuti kuis bonus, maka ia terlambat menyerahkan laporan." },
                { id: "OPT_C", html: "Jika seorang peserta mendapat pengurangan nilai, maka ia pasti terlambat menyerahkan laporan praktikum." },
                { id: "OPT_D", html: "Jika seorang peserta tidak mendapat pengurangan nilai atau berhak mengikuti kuis bonus, maka ia tidak terlambat menyerahkan laporan praktikum." },
                { id: "OPT_E", html: "Seorang peserta terlambat menyerahkan laporan praktikum, tetapi ia tetap berhak mengikuti kuis bonus." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah kalimat menjadi simbol: $P \\rightarrow (Q \\land \\sim R)$, dengan $P$: terlambat, $Q$: dapat pengurangan nilai, $\\sim R$: tidak berhak kuis bonus.</li>" +
                  '<li>Pakai kontraposisi + Hukum De Morgan: <span class="text-red-600 font-bold">$\\sim(Q \\land \\sim R) \\rightarrow \\sim P \\equiv (\\sim Q \\lor R) \\rightarrow \\sim P$</span>.</li>' +
                  '<li>Kunci utama yang sering menjebak: saat dinegasikan, kata <span class="text-red-600 font-bold">"dan" WAJIB berubah jadi "atau"</span>, dan "tidak berhak" berubah jadi "berhak".</li>' +
                  '<li>Hasilnya: <span class="text-red-600 font-bold">"Jika seorang peserta tidak mendapat pengurangan nilai atau berhak mengikuti kuis bonus, maka ia tidak terlambat menyerahkan laporan praktikum."</span></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 8 -> W1-PU-L2-02
        {
          item_id: "W1-PU-L2-02",
          level: 2,
          topik: "Penalaran Deduktif",
          subtopik: "Negasi Pernyataan Berkuantor & Silogisme Kategorial",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 6)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Negasi dari pernyataan <em>\"Semua peserta lokakarya hadir tepat waktu dan membawa laptop pribadi\"</em> adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Semua peserta lokakarya tidak hadir tepat waktu atau tidak membawa laptop pribadi." },
                { id: "OPT_B", html: "Ada peserta lokakarya yang tidak hadir tepat waktu dan tidak membawa laptop pribadi." },
                { id: "OPT_C", html: "Ada peserta lokakarya yang tidak hadir tepat waktu atau tidak membawa laptop pribadi." },
                { id: "OPT_D", html: "Tidak ada peserta lokakarya yang hadir tepat waktu dan membawa laptop pribadi." },
                { id: "OPT_E", html: "Jika ada peserta lokakarya hadir tepat waktu, maka ia tidak membawa laptop pribadi." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ada 2 hal yang wajib berubah saat membuat negasi: <span class="text-red-600 font-bold">"Semua" $\\rightarrow$ "Ada/Sebagian"</span> dan <span class="text-red-600 font-bold">"$P$ dan $Q$" $\\rightarrow$ "tidak $P$ ATAU tidak $Q$"</span>.</li>' +
                  '<li>Terapkan langsung: <span class="text-red-600 font-bold">"Ada peserta lokakarya yang tidak hadir tepat waktu atau tidak membawa laptop pribadi."</span></li>' +
                  '<li>Hati-hati jebakan: opsi yang masih memakai kata "dan" keliru karena melupakan Hukum De Morgan.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 9 -> W1-PU-L2-03
        {
          item_id: "W1-PU-L2-03",
          level: 2,
          topik: "Penalaran Induktif",
          subtopik: "Penarikan Simpulan & Evaluasi Argumen Berbasis Data",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Dalam sebuah uji kebugaran, pelari Kelompok P meminum kopi hitam sebelum berlari, sedangkan Kelompok Q hanya meminum air putih. Hasil uji menunjukkan waktu tempuh rata-rata Kelompok P membaik sebesar $8\\%$, sedangkan waktu tempuh Kelompok Q tidak berubah. Namun, sebanyak $30\\%$ pelari Kelompok P mengeluhkan jantung berdebar dan mual di tengah lintasan, sementara tidak ada pelari Kelompok Q yang mengalami keluhan tersebut.</p>" +
                "<p>Jika data uji kebugaran di atas benar, pernyataan manakah yang pasti benar?</p>",
              options: [
                { id: "OPT_A", html: "Seluruh pelari Kelompok P mengalami keluhan mual sehingga gagal menyelesaikan lintasan lari." },
                { id: "OPT_B", html: "Sebagian pelari yang meminum kopi hitam sebelum berlari mengalami keluhan fisik meskipun rata-rata waktu tempuh kelompoknya membaik." },
                { id: "OPT_C", html: "Air putih terbukti menurunkan kecepatan lari seluruh pelari pada Kelompok Q." },
                { id: "OPT_D", html: "Minum kopi hitam selalu aman bagi semua atlet lari jarak jauh tanpa efek samping." },
                { id: "OPT_E", html: "Pelari Kelompok P yang tidak mengeluh mual pasti memiliki waktu tempuh lebih lambat daripada Kelompok Q." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ambil dua fakta pasti dari teks: (1) rata-rata waktu Kelompok P membaik $8\\%$, dan (2) sebanyak <span class="text-red-600 font-bold">$30\\%$ (sebagian) pelari Kelompok P mengeluh jantung berdebar &amp; mual</span>.</li>' +
                  '<li>Eliminasi cepat opsi yang melanggar fakta: "seluruh" salah (cuma $30\\%$), "menurunkan" salah (teks menyebut tidak berubah), dan "selalu aman" salah.</li>' +
                  '<li>Simpulan tepat tanpa asumsi tambahan: <span class="text-red-600 font-bold">"Sebagian pelari yang meminum kopi hitam sebelum berlari mengalami keluhan fisik meskipun rata-rata waktu tempuh kelompoknya membaik."</span></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 10 -> W1-PU-L2-04 (Kuantitatif Bervarian A & B)
        {
          item_id: "W1-PU-L2-04",
          level: 2,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pecahan, Persentase Bertahap, & Proporsi",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 25)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Petugas perpustakaan mencatat bahwa $40\\%$ dari $\\frac{1}{2}$ seluruh koleksi buku fiksi telah dipinjam bulan ini, yaitu sebanyak $60$ buku. Berapakah $75\\%$ dari seluruh koleksi buku fiksi di perpustakaan tersebut?</p>",
              options: [
                { id: "OPT_A", html: "180 buku" },
                { id: "OPT_B", html: "225 buku" },
                { id: "OPT_C", html: "240 buku" },
                { id: "OPT_D", html: "250 buku" },
                { id: "OPT_E", html: "300 buku" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kata "dari" pada pecahan/persen artinya <span class="text-red-600 font-bold">DIKALI</span>: $40\\% \\times \\frac{1}{2} = 20\\%$ dari seluruh buku.</li>' +
                  '<li>Cari total buku ($N$): $20\\% \\times N = 60 \\implies \\frac{1}{5}N = 60 \\implies$ <span class="text-red-600 font-bold">$N = 300$ buku</span>.</li>' +
                  '<li>Hitung target: $75\\% \\times 300 = \\frac{3}{4} \\times 300 =$ <span class="text-red-600 font-bold">$225$ buku</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Petugas perpustakaan mencatat bahwa $50\\%$ dari $\\frac{2}{5}$ seluruh koleksi buku fiksi telah dipinjam bulan ini, yaitu sebanyak $50$ buku. Berapakah $80\\%$ dari seluruh koleksi buku fiksi di perpustakaan tersebut?</p>",
              options: [
                { id: "OPT_A", html: "160 buku" },
                { id: "OPT_B", html: "200 buku" },
                { id: "OPT_C", html: "220 buku" },
                { id: "OPT_D", html: "240 buku" },
                { id: "OPT_E", html: "250 buku" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kata "dari" pada pecahan/persen artinya <span class="text-red-600 font-bold">DIKALI</span>: $50\\% \\times \\frac{2}{5} = 20\\%$ dari seluruh buku.</li>' +
                  '<li>Cari total buku ($N$): $20\\% \\times N = 50 \\implies \\frac{1}{5}N = 50 \\implies$ <span class="text-red-600 font-bold">$N = 250$ buku</span>.</li>' +
                  '<li>Hitung target: $80\\% \\times 250 = \\frac{4}{5} \\times 250 =$ <span class="text-red-600 font-bold">$200$ buku</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 11 -> W1-PU-L2-05 (Kuantitatif Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W1-PU-L2-05",
          level: 2,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pola Bilangan & Deret",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 60,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 24)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Banyak pengunjung sebuah galeri seni selama empat hari pertama mengikuti pola bilangan $6,\\; 18,\\; 14,\\; 42$. Pada pekan pameran baru dengan pola operasi yang persis sama, tercatat $10$ pengunjung pada hari pertama. Berapakah banyak pengunjung galeri seni tersebut pada hari keempat? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik angka bulat tanpa spasi",
              ansB64: _e("78"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari pola operasi dari barisan contoh ($6, 18, 14, 42$): $6 \\xrightarrow{\\times 3} 18 \\xrightarrow{-4} 14 \\xrightarrow{\\times 3} 42$. Polanya adalah <span class="text-red-600 font-bold">$\\times 3$ lalu $-4$</span>.</li>' +
                  '<li>Terapkan pola yang sama mulai dari Hari $1 = 10$: Hari $2 = 10 \\times 3 = 30 \\rightarrow$ Hari $3 = 30 - 4 = 26 \\rightarrow$ Hari $4 = 26 \\times 3 =$ <span class="text-red-600 font-bold">$78$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Banyak pengunjung sebuah galeri seni selama empat hari pertama mengikuti pola bilangan $4,\\; 12,\\; 9,\\; 27$. Pada pekan pameran baru dengan pola operasi yang persis sama, tercatat $8$ pengunjung pada hari pertama. Berapakah banyak pengunjung galeri seni tersebut pada hari keempat? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik angka bulat tanpa spasi",
              ansB64: _e("63"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari pola operasi dari barisan contoh ($4, 12, 9, 27$): $4 \\xrightarrow{\\times 3} 12 \\xrightarrow{-3} 9 \\xrightarrow{\\times 3} 27$. Polanya adalah <span class="text-red-600 font-bold">$\\times 3$ lalu $-3$</span>.</li>' +
                  '<li>Terapkan pola yang sama mulai dari Hari $1 = 8$: Hari $2 = 8 \\times 3 = 24 \\rightarrow$ Hari $3 = 24 - 3 = 21 \\rightarrow$ Hari $4 = 21 \\times 3 =$ <span class="text-red-600 font-bold">$63$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 12 -> W1-PU-L2-06
        {
          item_id: "W1-PU-L2-06",
          level: 2,
          topik: "Penalaran Deduktif",
          subtopik: "Negasi Pernyataan Berkuantor & Silogisme Kategorial",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 6)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan dua premis berikut!</p>" +
                '<ul class="list-disc pl-5 space-y-1 my-2">' +
                  "<li>Semua buah yang kaya vitamin C membantu menjaga daya tahan tubuh.</li>" +
                  "<li>Sebagian buah di keranjang meja makan kaya vitamin C.</li>" +
                "</ul>" +
                "<p>Simpulan yang pasti benar berdasarkan kedua premis tersebut adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Sebagian buah di keranjang meja makan membantu menjaga daya tahan tubuh." },
                { id: "OPT_B", html: "Semua buah di keranjang meja makan membantu menjaga daya tahan tubuh." },
                { id: "OPT_C", html: "Sebagian buah di keranjang meja makan tidak membantu menjaga daya tahan tubuh." },
                { id: "OPT_D", html: "Semua buah yang membantu menjaga daya tahan tubuh berada di keranjang meja makan." },
                { id: "OPT_E", html: "Tidak ada buah di keranjang meja makan yang kaya vitamin C." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Aturan silogisme kuantor: <span class="text-red-600 font-bold">"Semua" + "Sebagian" $\\implies$ simpulan WAJIB "Sebagian"</span> (opsi yang diawali "Semua" otomatis gugur).</li>' +
                  '<li>Coret kata penghubung yang sama ("kaya vitamin C"), lalu gabungkan sisanya: <span class="text-red-600 font-bold">"Sebagian buah di keranjang meja makan membantu menjaga daya tahan tubuh."</span></li>' +
                  '<li>Jangan terkecoh! Dalam logika, "sebagian punya" <span class="text-red-600 font-bold">TIDAK otomatis</span> berarti "sebagian lain tidak punya".</li>' +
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
        // No. 13 -> W1-PU-L3-01
        {
          item_id: "W1-PU-L3-01",
          level: 3,
          topik: "Penalaran Deduktif",
          subtopik: "Ekuivalensi Logika & Kontraposisi Implikasi",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PU No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Pernyataan yang SESUAI dengan <em>\"Jika seorang penyanyi merilis album baru atau mengadakan tur konser di lima kota, maka popularitas penyanyi tersebut akan meningkat secara signifikan\"</em> adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Jika popularitas seorang penyanyi tidak meningkat secara signifikan, maka penyanyi tersebut tidak merilis album baru atau tidak mengadakan tur konser di lima kota." },
                { id: "OPT_B", html: "Jika popularitas seorang penyanyi tidak meningkat secara signifikan, maka penyanyi tersebut tidak merilis album baru dan tidak mengadakan tur konser di lima kota." },
                { id: "OPT_C", html: "Jika popularitas seorang penyanyi meningkat secara signifikan, maka penyanyi tersebut merilis album baru atau mengadakan tur konser di lima kota." },
                { id: "OPT_D", html: "Jika popularitas seorang penyanyi meningkat secara signifikan, maka penyanyi tersebut merilis album baru dan mengadakan tur konser di lima kota." },
                { id: "OPT_E", html: "Jika seorang penyanyi tidak merilis album baru dan tidak mengadakan tur konser di lima kota, maka popularitas penyanyi tersebut tidak meningkat secara signifikan." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Bentuk soal: $(P \\lor Q) \\rightarrow R$ dengan $P$: rilis album, $Q$: tur konser, $R$: popularitas naik.</li>" +
                  '<li>Gunakan kontraposisi + Hukum De Morgan: <span class="text-red-600 font-bold">$\\sim R \\rightarrow \\sim(P \\lor Q) \\equiv \\sim R \\rightarrow (\\sim P \\land \\sim Q)$</span>.</li>' +
                  '<li>Perhatikan perubahan tanda: kata <span class="text-red-600 font-bold">"atau" ($\\lor$) berubah menjadi "dan" ($\\land$)</span>.</li>' +
                  '<li>Jadi: <span class="text-red-600 font-bold">"Jika popularitas seorang penyanyi tidak meningkat secara signifikan, maka penyanyi tersebut tidak merilis album baru dan tidak mengadakan tur konser di lima kota."</span></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 14 -> W1-PU-L3-02
        {
          item_id: "W1-PU-L3-02",
          level: 3,
          topik: "Penalaran Deduktif",
          subtopik: "Negasi Pernyataan Berkuantor & Silogisme Kategorial",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PU No. 6)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Negasi dari pernyataan <em>\"Semua spektrum gelombang elektromagnetik tidak memiliki massa namun memiliki momentum\"</em> adalah:</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(i) Semua spektrum gelombang elektromagnetik memiliki massa dan tidak memiliki momentum.</li>" +
                  "<li>(ii) Tidak semua spektrum gelombang elektromagnetik tidak memiliki massa dan memiliki momentum.</li>" +
                  "<li>(iii) Ada spektrum gelombang elektromagnetik yang memiliki massa dan tidak memiliki momentum.</li>" +
                  "<li>(iv) Ada spektrum gelombang elektromagnetik yang memiliki massa atau tidak memiliki momentum.</li>" +
                "</ol>" +
                "<p>Pernyataan yang BENAR adalah ...</p>",
              options: [
                { id: "OPT_A", html: "(i), (ii), dan (iii)" },
                { id: "OPT_B", html: "(i) dan (iii) saja" },
                { id: "OPT_C", html: "(ii) dan (iv) saja" },
                { id: "OPT_D", html: "(iv) saja" },
                { id: "OPT_E", html: "(i), (ii), (iii), dan (iv)" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kata <span class="text-red-600 font-bold">"namun" dalam logika sama artinya dengan "dan" ($\\land$)</span>, jadi bentuk soal: Semua: $(\\sim M \\land P)$.</li>' +
                  '<li>Cara 1 (langsung): cukup tambahkan "Tidak semua..." di depan kalimat asli $\\rightarrow$ cocok dengan pernyataan <span class="text-red-600 font-bold">(ii)</span>.</li>' +
                  '<li>Cara 2 (De Morgan): "Semua" $\\rightarrow$ "Ada", dan <span class="text-red-600 font-bold">$\\sim(\\sim M \\land P) \\equiv M \\lor \\sim P$</span> (memiliki massa atau tidak memiliki momentum) $\\rightarrow$ cocok dengan pernyataan <span class="text-red-600 font-bold">(iv)</span>.</li>' +
                  '<li>Jadi yang benar adalah <span class="text-red-600 font-bold">(ii) dan (iv) saja</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 15 -> W1-PU-L3-03
        {
          item_id: "W1-PU-L3-03",
          level: 3,
          topik: "Penalaran Induktif",
          subtopik: "Penarikan Simpulan & Evaluasi Argumen Berbasis Data",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PU No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Seseorang dengan profil lipid tipe B memiliki risiko penyakit jantung yang jauh lebih besar dibandingkan seseorang dengan profil lipid tipe A. Dalam sebuah eksperimen, relawan dengan profil lipid tipe A maupun tipe B menjalani pola makan rendah lemak. Kadar kolesterol pada relawan tipe B langsung mengalami penurunan yang cukup besar, meskipun profil lipid mereka tidak berubah. Namun, para sukarelawan tipe A tidak menunjukkan manfaat dari pola makan tersebut, dan $40\\%$ dari mereka justru berubah menjadi memiliki profil tipe B.</p>" +
                "<p>Jika argumen di atas benar, manakah dari pernyataan berikut yang benar?</p>",
              options: [
                { id: "OPT_A", html: "Dalam eksperimen tersebut, sebagian besar relawan mengalami setidaknya sedikit penurunan risiko penyakit jantung sebagai akibat dari menjalani pola makan tersebut." },
                { id: "OPT_B", html: "Orang dengan profil lipid tipe B memiliki kadar kolesterol rata-rata yang lebih tinggi daripada orang dengan profil lipid tipe A." },
                { id: "OPT_C", html: "Selain menerapkan pola makan rendah lemak, sebagian besar sukarelawan tidak melakukan perubahan besar pada aspek lain dari gaya hidup mereka yang dapat memengaruhi kadar kolesterol atau profil lipid mereka." },
                { id: "OPT_D", html: "Penurunan kadar kolesterol pada para relawan sepenuhnya bertanggung jawab atas perubahan profil lipid mereka." },
                { id: "OPT_E", html: "Setidaknya beberapa relawan dalam eksperimen mengalami peningkatan risiko penyakit jantung setelah menjalani pola makan rendah lemak." }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Sambungkan 2 fakta kunci dari paragraf: (a) <span class="text-red-600 font-bold">Tipe B punya risiko penyakit jantung jauh lebih besar daripada Tipe A</span>; (b) Setelah diet rendah lemak, <span class="text-red-600 font-bold">$40\\%$ relawan Tipe A justru berubah menjadi Tipe B</span>.</li>' +
                  '<li>Gabungkan keduanya: berarti ada relawan ($40\\%$ dari grup A = "setidaknya beberapa relawan") yang <span class="text-red-600 font-bold">mengalami peningkatan risiko penyakit jantung setelah menjalani pola makan rendah lemak</span>.</li>' +
                  "<li>Opsi lain salah karena tidak pernah disebut teks (misalnya perbandingan kadar kolesterol rata-rata Tipe A vs Tipe B).</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 16 -> W1-PU-L3-04 (Kuantitatif Bervarian A & B)
        {
          item_id: "W1-PU-L3-04",
          level: 3,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pecahan, Persentase Bertahap, & Proporsi",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PU No. 25)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Panitia konser mencatat bahwa $30\\%$ dari $\\frac{2}{5}$ seluruh tiket telah terjual pada hari pertama, yaitu sebanyak $180$ tiket. Berapakah $90\\%$ dari jumlah seluruh tiket yang disediakan panitia?</p>",
              options: [
                { id: "OPT_A", html: "1.350" },
                { id: "OPT_B", html: "1.500" },
                { id: "OPT_C", html: "1.800" },
                { id: "OPT_D", html: "2.000" },
                { id: "OPT_E", html: "2.100" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kalikan persen dan pecahannya dulu: <span class="text-red-600 font-bold">$30\\% \\times \\frac{2}{5} = \\frac{3}{10} \\times \\frac{2}{5} = \\frac{3}{25}$</span> (atau $12\\%$).</li>' +
                  '<li>Cari total seluruh tiket ($N$): $\\frac{3}{25}N = 180 \\implies N = 180 \\times \\frac{25}{3} =$ <span class="text-red-600 font-bold">$1.500$ tiket</span>.</li>' +
                  '<li>Jangan berhenti di $1.500$ (jebakan)! Hitung yang ditanya: $90\\% \\times 1.500 =$ <span class="text-red-600 font-bold">$1.350$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Panitia konser mencatat bahwa $25\\%$ dari $\\frac{2}{5}$ seluruh tiket telah terjual pada hari pertama, yaitu sebanyak $120$ tiket. Berapakah $80\\%$ dari jumlah seluruh tiket yang disediakan panitia?</p>",
              options: [
                { id: "OPT_A", html: "840" },
                { id: "OPT_B", html: "960" },
                { id: "OPT_C", html: "1.080" },
                { id: "OPT_D", html: "1.200" },
                { id: "OPT_E", html: "1.440" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kalikan persen dan pecahannya dulu: <span class="text-red-600 font-bold">$25\\% \\times \\frac{2}{5} = \\frac{1}{4} \\times \\frac{2}{5} = \\frac{1}{10}$</span> (atau $10\\%$).</li>' +
                  '<li>Cari total seluruh tiket ($N$): $\\frac{1}{10}N = 120 \\implies$ <span class="text-red-600 font-bold">$N = 1.200$ tiket</span>.</li>' +
                  '<li>Jangan berhenti di $1.200$ (jebakan)! Hitung yang ditanya: $80\\% \\times 1.200 =$ <span class="text-red-600 font-bold">$960$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 17 -> W1-PU-L3-05 (Kuantitatif Bervarian A & B)
        {
          item_id: "W1-PU-L3-05",
          level: 3,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pola Bilangan & Deret",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PU No. 24)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Pada suatu percobaan, banyak bakteri dalam sebuah tabung selama lima hari berturut-turut adalah $8,\\; 24,\\; 19,\\; 57,\\; 52$. Jika jumlah bakteri pada hari pertama adalah $40$ ribu dan pola operasi bersifat konstan mengikuti pola tersebut, berapakah jumlah bakteri pada hari kelima?</p>",
              options: [
                { id: "OPT_A", html: "300 ribu" },
                { id: "OPT_B", html: "305 ribu" },
                { id: "OPT_C", html: "315 ribu" },
                { id: "OPT_D", html: "320 ribu" },
                { id: "OPT_E", html: "340 ribu" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek pola barisan contoh ($8, 24, 19, 57, 52$): $8 \\xrightarrow{\\times 3} 24 \\xrightarrow{-5} 19 \\xrightarrow{\\times 3} 57 \\xrightarrow{-5} 52$.</li>" +
                  '<li>Jadi polanya selalu bergantian: <span class="text-red-600 font-bold">$\\times 3$ lalu $-5$</span>.</li>' +
                  '<li>Terapkan dari Hari $1 = 40$ ribu: Hari $2 = 40 \\times 3 = 120 \\rightarrow$ Hari $3 = 120 - 5 = 115 \\rightarrow$ Hari $4 = 115 \\times 3 = 345 \\rightarrow$ Hari $5 = 345 - 5 =$ <span class="text-red-600 font-bold">$340$ ribu</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Pada suatu percobaan, banyak bakteri dalam sebuah tabung selama lima hari berturut-turut adalah $8,\\; 24,\\; 19,\\; 57,\\; 52$. Jika jumlah bakteri pada hari pertama adalah $30$ ribu dan pola operasi bersifat konstan mengikuti pola tersebut, berapakah jumlah bakteri pada hari kelima?</p>",
              options: [
                { id: "OPT_A", html: "210 ribu" },
                { id: "OPT_B", html: "225 ribu" },
                { id: "OPT_C", html: "240 ribu" },
                { id: "OPT_D", html: "250 ribu" },
                { id: "OPT_E", html: "255 ribu" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek pola barisan contoh ($8, 24, 19, 57, 52$): $8 \\xrightarrow{\\times 3} 24 \\xrightarrow{-5} 19 \\xrightarrow{\\times 3} 57 \\xrightarrow{-5} 52$.</li>" +
                  '<li>Jadi polanya selalu bergantian: <span class="text-red-600 font-bold">$\\times 3$ lalu $-5$</span>.</li>' +
                  '<li>Terapkan dari Hari $1 = 30$ ribu: Hari $2 = 30 \\times 3 = 90 \\rightarrow$ Hari $3 = 90 - 5 = 85 \\rightarrow$ Hari $4 = 85 \\times 3 = 255 \\rightarrow$ Hari $5 = 255 - 5 =$ <span class="text-red-600 font-bold">$250$ ribu</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 18 -> W1-PU-L3-06 (PGK_TABEL Memperkuat/Memperlemah)
        {
          item_id: "W1-PU-L3-06",
          level: 3,
          topik: "Penalaran Induktif",
          subtopik: "Penarikan Simpulan & Evaluasi Argumen Berbasis Data",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 80,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Koordinator akademik suatu SMA mengklaim bahwa program kelas tambahan sore matematika merupakan penyebab utama naiknya nilai rata-rata Try Out matematika kelas XII sebesar $15\\%$ dalam dua bulan terakhir.</p>" +
                "<p>Tentukan apakah setiap temuan berikut <strong>MEMPERKUAT</strong> atau <strong>MEMPERLEMAH</strong> klaim koordinator akademik tersebut!</p>",
              colLabels: ["Memperkuat", "Memperlemah"],
              colCodes: ["K", "L"],
              rows: [
                {
                  id: "R1",
                  html: "Siswa kelas XII yang tidak mengikuti kelas tambahan sore memiliki nilai rata-rata Try Out yang stagnan pada periode yang sama."
                },
                {
                  id: "R2",
                  html: "Tingkat kesulitan soal Try Out terbaru jauh lebih mudah dibandingkan soal Try Out dua bulan sebelumnya."
                },
                {
                  id: "R3",
                  html: "Data presensi menunjukkan kurang dari 10% siswa kelas XII yang hadir mengikuti kelas tambahan sore tersebut."
                },
                {
                  id: "R4",
                  html: "Siswa yang hadir rutin di kelas tambahan mengalami kenaikan skor konsisten pada tiga kali evaluasi yang terkalibrasi setara."
                }
              ],
              ansB64: _e("1K-2L-3L-4K"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat kuncinya: <span class="text-red-600 font-bold">Memperkuat = bukti pendukung/pembanding cocok; Memperlemah = ada penyebab lain atau jumlah peserta tak masuk akal</span>.</li>' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Memperkuat</span>):</strong> Siswa yang tidak ikut kelas tambahan nilainya tidak naik $\\rightarrow$ membuktikan efek kelas tambahan.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Memperlemah</span>):</strong> Soal TO lebih mudah adalah penyebab alternatif naiknya nilai, bukan karena kelas tambahan.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Memperlemah</span>):</strong> Peserta kurang dari $10\\%$ terlalu kecil untuk mengangkat rata-rata satu angkatan sebesar $15\\%$.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Memperkuat</span>):</strong> Kenaikan konsisten di 3 tes setara membuktikan hasil bukan kebetulan.</li>' +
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
        // No. 19 -> W1-PU-L4-01
        {
          item_id: "W1-PU-L4-01",
          level: 4,
          topik: "Penalaran Deduktif",
          subtopik: "Ekuivalensi Logika & Kontraposisi Implikasi",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 7 & No. 17)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan pernyataan aturan berikut!</p>" +
                "<p><em>\"Jika tim riset menyelesaikan prototipe sebelum tenggat waktu, maka dana hibah tahap kedua dicairkan, kecuali jika laporan keuangan mengalami defisit.\"</em></p>" +
                "<p>Pernyataan yang ekuivalen secara logika dengan pernyataan tersebut adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Jika dana hibah tahap kedua tidak dicairkan, maka tim riset tidak menyelesaikan prototipe sebelum tenggat waktu dan laporan keuangan mengalami defisit." },
                { id: "OPT_B", html: "Jika dana hibah tahap kedua tidak dicairkan, maka tim riset tidak menyelesaikan prototipe sebelum tenggat waktu atau laporan keuangan mengalami defisit." },
                { id: "OPT_C", html: "Jika dana hibah tahap kedua dicairkan, maka tim riset menyelesaikan prototipe sebelum tenggat waktu dan laporan keuangan tidak mengalami defisit." },
                { id: "OPT_D", html: "Jika laporan keuangan tidak mengalami defisit, maka dana hibah tahap kedua pasti dicairkan." },
                { id: "OPT_E", html: "Jika tim riset tidak menyelesaikan prototipe sebelum tenggat waktu, maka dana hibah tahap kedua tidak dicairkan." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pahami arti kata "kecuali jika": syarat agar dana cair ($B$) ada dua, yaitu prototipe selesai ($P$) DAN laporan tidak defisit ($\\sim D$). Jadi: <span class="text-red-600 font-bold">$(P \\land \\sim D) \\rightarrow B$</span>.</li>' +
                  '<li>Pakai rumus kontraposisi + Hukum De Morgan: <span class="text-red-600 font-bold">$\\sim B \\rightarrow \\sim(P \\land \\sim D) \\equiv \\sim B \\rightarrow (\\sim P \\lor D)$</span>.</li>' +
                  '<li>Artinya: jika dana hibah tahap kedua tidak dicairkan, minimal salah satu penyebab terjadi&mdash;<span class="text-red-600 font-bold">tim riset tidak menyelesaikan prototipe sebelum tenggat waktu ATAU laporan keuangan mengalami defisit</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 20 -> W1-PU-L4-02 (PGK_TABEL Benar/Salah)
        {
          item_id: "W1-PU-L4-02",
          level: 4,
          topik: "Penalaran Deduktif",
          subtopik: "Negasi Pernyataan Berkuantor & Silogisme Kategorial",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 6)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui pernyataan asal $S$:</p>" +
                "<p><em>\"Semua kendaraan listrik tidak menghasilkan emisi knalpot, tetapi memerlukan baterai berbasis litium.\"</em></p>" +
                "<p>Tentukan apakah setiap pernyataan evaluasi logika mengenai $S$ berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Negasi dari $S$ adalah \"Semua kendaraan listrik menghasilkan emisi knalpot dan tidak memerlukan baterai berbasis litium.\""
                },
                {
                  id: "R2",
                  html: "Negasi dari $S$ adalah \"Ada kendaraan listrik yang menghasilkan emisi knalpot atau tidak memerlukan baterai berbasis litium.\""
                },
                {
                  id: "R3",
                  html: "Pernyataan $S$ ekuivalen dengan \"Tidak ada kendaraan listrik yang menghasilkan emisi knalpot atau tidak memerlukan baterai berbasis litium.\""
                },
                {
                  id: "R4",
                  html: "Jika ditemukan satu jenis kendaraan listrik berbahan bakar hidrogen yang tidak memakai baterai litium, pernyataan $S$ tetap bernilai benar."
                }
              ],
              ansB64: _e("1S-2B-3B-4S"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Tulis bentuk asal: $S \\equiv$ Semua: $(\\sim E \\land L)$ (kata "tetapi" sama dengan "dan"). Maka rumus negasinya: <span class="text-red-600 font-bold">$\\sim S \\equiv$ Ada: $(E \\lor \\sim L)$</span>.</li>' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Salah</span>):</strong> "Semua" belum diubah jadi "Ada" dan "dan" belum diubah jadi "atau".</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Benar</span>):</strong> Persis sesuai rumus $\\sim S$: "Ada ... menghasilkan emisi atau tidak memerlukan baterai litium".</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> Negasi dari $\\sim S$ kembali ke $S$ ("Tidak ada" adalah lawan dari "Ada").</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Salah</span>):</strong> Pernyataan "Semua" langsung gugur (salah) begitu ditemukan 1 saja contoh pengecualian.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 21 -> W1-PU-L4-03
        {
          item_id: "W1-PU-L4-03",
          level: 4,
          topik: "Penalaran Induktif",
          subtopik: "Penarikan Simpulan & Evaluasi Argumen Berbasis Data",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Orang yang rutin tidur kurang dari 5 jam per malam (Kelompok X) memiliki risiko gangguan metabolisme dua kali lipat lebih tinggi dibandingkan orang yang tidur 7&ndash;8 jam per malam (Kelompok Y). Dalam uji klinis selama sebulan, sukarelawan Kelompok X dan Kelompok Y sama-sama diberi suplemen pengatur irama tidur pada malam hari. Sebanyak $80\\%$ anggota Kelompok X mengalami perbaikan durasi tidur menjadi 6 jam per malam (belum menyamai Kelompok Y). Namun, sukarelawan Kelompok Y tidak merasakan peningkatan kebugaran, dan $35\\%$ dari mereka justru mengalami pergeseran jam tidur hingga hanya tidur kurang dari 5 jam per malam.</p>" +
                "<p>Jika hasil uji klinis tersebut benar, simpulan yang paling tepat adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Sebagian besar anggota Kelompok X telah menurunkan risiko gangguan metabolismenya hingga menyamai Kelompok Y." },
                { id: "OPT_B", html: "Suplemen tersebut tidak memiliki pengaruh biologis apa pun terhadap seluruh peserta uji klinis." },
                { id: "OPT_C", html: "Sebagian sukarelawan Kelompok Y justru mengalami peningkatan risiko gangguan metabolisme setelah mengonsumsi suplemen tersebut." },
                { id: "OPT_D", html: "Seluruh peserta yang tidur 6 jam per malam memiliki risiko metabolisme lebih tinggi daripada Kelompok X." },
                { id: "OPT_E", html: "Mengonsumsi suplemen pada siang hari lebih efektif daripada mengonsumsinya pada malam hari." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Tulis rantai premis: (1) $B \\rightarrow (M \\land K)$, (2) $K \\rightarrow (A \\lor C)$, dan fakta: $\\sim A \\land \\sim C \\equiv \\sim(A \\lor C)$.</li>" +
                  '<li>Mundur dari premis (2) pakai Modus Tollens: karena $\\sim(A \\lor C)$, maka pasti <span class="text-red-600 font-bold">$\\sim K$</span> (tidak merekrut tim keamanan data).</li>' +
                  '<li>Mundur ke premis (1): karena $K$ salah, maka $(M \\land K)$ otomatis salah, sehingga pasti <span class="text-red-600 font-bold">$\\sim B$</span> (tidak memperoleh pendanaan seri B).</li>' +
                  '<li>Awas jebakan: kita tidak bisa memastikan apakah $M$ (perluas pasar) terjadi atau tidak. Jadi yang pasti benar hanya <span class="text-red-600 font-bold">$\\sim B \\land \\sim K$</span> (tidak memperoleh pendanaan seri B dan tidak merekrut tim keamanan data).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 22 -> W1-PU-L4-04 (Kuantitatif Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W1-PU-L4-04",
          level: 4,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pecahan, Persentase Bertahap, & Proporsi",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 75,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 25)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah koperasi pangan menyisihkan $\\frac{3}{8}$ dari total stok beras untuk dijual di cabang kota. Dari bagian cabang kota tersebut, sebanyak $40\\%$ telah terjual pada hari pertama, yakni sebanyak $90\\text{ kg}$. Jika sebanyak $20\\%$ dari sisa seluruh stok beras yang belum terjual disimpan sebagai cadangan darurat, berapakah banyak beras (dalam kg) yang disimpan sebagai cadangan darurat? <em>(Ketik hanya bilangan bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat tanpa satuan",
              ansB64: _e("102"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cari porsi yang terjual hari pertama: $40\\% \\times \\frac{3}{8}N = \\frac{2}{5} \\times \\frac{3}{8}N = \\frac{3}{20}N$.</li>" +
                  '<li>Cari total stok awal ($N$): $\\frac{3}{20}N = 90 \\implies N = 90 \\times \\frac{20}{3} =$ <span class="text-red-600 font-bold">$600\\text{ kg}$</span>.</li>' +
                  '<li>Hati-hati kata kunci <span class="text-red-600 font-bold">"sisa seluruh stok"</span>: yang baru terjual cuma $90\\text{ kg}$, jadi sisa seluruh stok $= 600 - 90 = 510\\text{ kg}$.</li>' +
                  '<li>Hitung cadangan darurat: $20\\% \\times 510 = \\frac{1}{5} \\times 510 =$ <span class="text-red-600 font-bold">$102$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sebuah koperasi pangan menyisihkan $\\frac{2}{5}$ dari total stok beras untuk dijual di cabang kota. Dari bagian cabang kota tersebut, sebanyak $25\\%$ telah terjual pada hari pertama, yakni sebanyak $50\\text{ kg}$. Jika sebanyak $20\\%$ dari sisa seluruh stok beras yang belum terjual disimpan sebagai cadangan darurat, berapakah banyak beras (dalam kg) yang disimpan sebagai cadangan darurat? <em>(Ketik hanya bilangan bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat tanpa satuan",
              ansB64: _e("90"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cari porsi yang terjual hari pertama: $25\\% \\times \\frac{2}{5}N = \\frac{1}{4} \\times \\frac{2}{5}N = \\frac{1}{10}N$.</li>" +
                  '<li>Cari total stok awal ($N$): $\\frac{1}{10}N = 50 \\implies$ <span class="text-red-600 font-bold">$N = 500\\text{ kg}$</span>.</li>' +
                  '<li>Hati-hati kata kunci <span class="text-red-600 font-bold">"sisa seluruh stok"</span>: yang baru terjual cuma $50\\text{ kg}$, jadi sisa seluruh stok $= 500 - 50 = 450\\text{ kg}$.</li>' +
                  '<li>Hitung cadangan darurat: $20\\% \\times 450 = \\frac{1}{5} \\times 450 =$ <span class="text-red-600 font-bold">$90$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 23 -> W1-PU-L4-05 (Kuantitatif Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W1-PU-L4-05",
          level: 4,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pola Bilangan & Deret",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 75,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 24)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jumlah koloni mikroba pada tabung pengamatan pertama selama enam jam berturut-turut tercatat mengikuti pola $4,\\; 12,\\; 9,\\; 27,\\; 24,\\; 72$ (dalam ribu sel). Pada tabung kedua yang mengikuti pola operasi identik dengan jumlah awal $10$ ribu sel pada jam ke-1, berapakah selisih jumlah koloni mikroba (dalam ribu sel) antara jam ke-5 dan jam ke-3? <em>(Ketik hanya bilangan bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat tanpa satuan",
              ansB64: _e("51"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Temukan pola tabung pertama ($4, 12, 9, 27, 24, 72$): selalu bergantian <span class="text-red-600 font-bold">$\\times 3$ lalu $-3$</span>.</li>' +
                  "<li>Susun tabung kedua mulai dari Jam $1 = 10$: Jam $2 = 30 \\rightarrow$ Jam $3 = 27 \\rightarrow$ Jam $4 = 81 \\rightarrow$ Jam $5 = 78$.</li>" +
                  '<li>Jangan lupa yang ditanya <span class="text-red-600 font-bold">SELISIH Jam ke-5 dan Jam ke-3</span>: $78 - 27 =$ <span class="text-red-600 font-bold">$51$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jumlah koloni mikroba pada tabung pengamatan pertama selama lima jam berturut-turut tercatat mengikuti pola $5,\\; 10,\\; 8,\\; 16,\\; 14$ (dalam ribu sel). Pada tabung kedua yang mengikuti pola operasi identik dengan jumlah awal $12$ ribu sel pada jam ke-1, berapakah selisih jumlah koloni mikroba (dalam ribu sel) antara jam ke-5 dan jam ke-3? <em>(Ketik hanya bilangan bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat tanpa satuan",
              ansB64: _e("20"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Temukan pola tabung pertama ($5, 10, 8, 16, 14$): selalu bergantian <span class="text-red-600 font-bold">$\\times 2$ lalu $-2$</span>.</li>' +
                  "<li>Susun tabung kedua mulai dari Jam $1 = 12$: Jam $2 = 24 \\rightarrow$ Jam $3 = 22 \\rightarrow$ Jam $4 = 44 \\rightarrow$ Jam $5 = 42$.</li>" +
                  '<li>Jangan lupa yang ditanya <span class="text-red-600 font-bold">SELISIH Jam ke-5 dan Jam ke-3</span>: $42 - 22 =$ <span class="text-red-600 font-bold">$20$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 24 -> W1-PU-L4-06 (Kuantitatif Bervarian A & B)
        {
          item_id: "W1-PU-L4-06",
          level: 4,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pecahan, Persentase Bertahap, & Proporsi",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 25 & No. 27)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Mesin produksi P memiliki efisiensi $75\\%$, sedangkan Mesin Q memiliki efisiensi $60\\%$. Jika Mesin P ditargetkan menghasilkan jumlah produk dua kali lipat dari jumlah produk yang dihasilkan Mesin Q, berapakah perbandingan banyak bahan baku yang dibutuhkan Mesin P terhadap Mesin Q?</p>",
              options: [
                { id: "OPT_A", html: "$8 : 5$" },
                { id: "OPT_B", html: "$5 : 8$" },
                { id: "OPT_C", html: "$5 : 4$" },
                { id: "OPT_D", html: "$4 : 5$" },
                { id: "OPT_E", html: "$10 : 3$" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat rumus hubungan efisiensi: $\\text{Produk} = \\text{Efisiensi} \\times \\text{Bahan Baku}$, sehingga <span class="text-red-600 font-bold">$\\text{Bahan Baku} = \\frac{\\text{Produk}}{\\text{Efisiensi}}$</span>.</li>' +
                  "<li>Misalkan produk $Q = 1$, maka produk $P = 2$ (dua kali lipat).</li>" +
                  '<li>Bandingkan langsung: $B_P : B_Q = \\frac{2}{0{,}75} : \\frac{1}{0{,}60} = \\frac{2}{3/4} : \\frac{1}{3/5} = \\frac{8}{3} : \\frac{5}{3} =$ <span class="text-red-600 font-bold">$8 : 5$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Mesin produksi P memiliki efisiensi $80\\%$, sedangkan Mesin Q memiliki efisiensi $50\\%$. Jika Mesin P ditargetkan menghasilkan jumlah produk dua kali lipat dari jumlah produk yang dihasilkan Mesin Q, berapakah perbandingan banyak bahan baku yang dibutuhkan Mesin P terhadap Mesin Q?</p>",
              options: [
                { id: "OPT_A", html: "$4 : 5$" },
                { id: "OPT_B", html: "$5 : 4$" },
                { id: "OPT_C", html: "$8 : 5$" },
                { id: "OPT_D", html: "$5 : 8$" },
                { id: "OPT_E", html: "$10 : 3$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat rumus hubungan efisiensi: $\\text{Produk} = \\text{Efisiensi} \\times \\text{Bahan Baku}$, sehingga <span class="text-red-600 font-bold">$\\text{Bahan Baku} = \\frac{\\text{Produk}}{\\text{Efisiensi}}$</span>.</li>' +
                  "<li>Misalkan produk $Q = 1$, maka produk $P = 2$ (dua kali lipat).</li>" +
                  '<li>Bandingkan langsung: $B_P : B_Q = \\frac{2}{0{,}80} : \\frac{1}{0{,}50} = 2{,}5 : 2 =$ <span class="text-red-600 font-bold">$5 : 4$</span>.</li>' +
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
        // No. 25 -> W1-PU-L5-01
        {
          item_id: "W1-PU-L5-01",
          level: 5,
          topik: "Penalaran Deduktif",
          subtopik: "Ekuivalensi Logika & Kontraposisi Implikasi",
          format: "PG_5",
          t_min: 10,
          t_soft: 80,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan informasi berikut dengan saksama!</p>" +
                "<p>Jika suatu perusahaan rintisan memperoleh pendanaan seri B, maka perusahaan tersebut memperluas pasar regional dan merekrut tim keamanan data. Jika perusahaan merekrut tim keamanan data, maka perusahaan wajib mengaudit server pusat atau mengganti penyedia layanan awan. Pada tahun ini, Perusahaan Z tidak mengaudit server pusat dan tidak mengganti penyedia layanan awan.</p>" +
                "<p>Simpulan yang PASTI BENAR berdasarkan informasi di atas adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Perusahaan Z tidak memperluas pasar regional dan tidak memperoleh pendanaan seri B." },
                { id: "OPT_B", html: "Perusahaan Z memperoleh pendanaan seri B, tetapi gagal merekrut tim keamanan data." },
                { id: "OPT_C", html: "Perusahaan Z tidak memperoleh pendanaan seri B dan tidak merekrut tim keamanan data." },
                { id: "OPT_D", html: "Jika Perusahaan Z memperluas pasar regional, maka ia pasti mengaudit server pusat tahun depan." },
                { id: "OPT_E", html: "Perusahaan Z pasti tidak membutuhkan layanan awan maupun pasar regional." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Tulis rantai premis: (1) $B \\rightarrow (M \\land K)$, (2) $K \\rightarrow (A \\lor C)$, dan fakta: $\\neg A \\land \\neg C \\equiv \\neg(A \\lor C)$.</li>" +
                  '<li>Mundur dari premis (2) pakai Modus Tollens: karena $\\neg(A \\lor C)$, maka pasti <span class="text-red-600 font-bold">$\\neg K$</span> (tidak merekrut tim keamanan data).</li>' +
                  '<li>Mundur ke premis (1): karena $K$ salah, maka $(M \\land K)$ otomatis salah, sehingga pasti <span class="text-red-600 font-bold">$\\neg B$</span> (tidak memperoleh pendanaan seri B).</li>' +
                  '<li>Awas jebakan: kita tidak bisa memastikan apakah $M$ (perluas pasar) terjadi atau tidak. Jadi yang pasti benar hanya <span class="text-red-600 font-bold">$\\neg B \\land \\neg K$</span> (tidak memperoleh pendanaan seri B dan tidak merekrut tim keamanan data).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 26 -> W1-PU-L5-02
        {
          item_id: "W1-PU-L5-02",
          level: 5,
          topik: "Penalaran Deduktif",
          subtopik: "Negasi Pernyataan Berkuantor & Silogisme Kategorial",
          format: "PG_5",
          t_min: 10,
          t_soft: 80,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 6)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan empat premis berikut!</p>" +
                '<ul class="list-disc pl-5 space-y-1 my-2">' +
                  "<li>Semua dokumen kontrak bernilai di atas Rp1 miliar wajib diperiksa divisi hukum.</li>" +
                  "<li>Tidak ada dokumen yang diperiksa divisi hukum yang lolos tanpa tanda tangan direktur utama.</li>" +
                  "<li>Sebagian arsip proyek cabang barat adalah dokumen kontrak bernilai di atas Rp1 miliar.</li>" +
                  "<li>Sebagian arsip proyek cabang barat tidak mendapat tanda tangan direktur utama.</li>" +
                "</ul>" +
                "<p>Simpulan yang PASTI BENAR berdasarkan keempat premis di atas adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Semua arsip proyek cabang barat wajib diperiksa oleh divisi hukum." },
                { id: "OPT_B", html: "Semua dokumen yang mendapat tanda tangan direktur utama bernilai di atas Rp1 miliar." },
                { id: "OPT_C", html: "Sebagian dokumen kontrak bernilai di atas Rp1 miliar tidak mendapat tanda tangan direktur utama." },
                { id: "OPT_D", html: "Sebagian arsip proyek cabang barat bukan dokumen kontrak bernilai di atas Rp1 miliar dan sebagian lainnya wajib mendapat tanda tangan direktur utama." },
                { id: "OPT_E", html: "Tidak ada arsip proyek cabang barat yang diperiksa oleh divisi hukum." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Gabungkan premis 1 &amp; 2 menjadi rantai berurutan: <span class="text-red-600 font-bold">Kontrak &gt; 1 M ($K$) $\\subset$ Periksa Hukum ($H$) $\\subset$ TTD Dirut ($T$)</span>.</li>' +
                  '<li>Baca premis 3 (maju): sebagian arsip cabang barat masuk $K$, maka <span class="text-red-600 font-bold">sebagian itu wajib masuk $T$</span> (wajib mendapat tanda tangan direktur utama).</li>' +
                  '<li>Baca premis 4 (mundur / kontraposisi): sebagian arsip cabang barat tidak masuk $T$, maka <span class="text-red-600 font-bold">sebagian itu pasti bukan $K$</span> (bukan dokumen kontrak bernilai di atas Rp1 miliar).</li>' +
                  '<li>Gabungan langkah 2 dan 3: <span class="text-red-600 font-bold">"Sebagian arsip proyek cabang barat bukan dokumen kontrak bernilai di atas Rp1 miliar dan sebagian lainnya wajib mendapat tanda tangan direktur utama."</span></li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 27 -> W1-PU-L5-03 (PGK_TABEL Benar/Salah)
        {
          item_id: "W1-PU-L5-03",
          level: 5,
          topik: "Penalaran Induktif",
          subtopik: "Penarikan Simpulan & Evaluasi Argumen Berbasis Data",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 95,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah studi klinik menguji suplemen tidur herbal pada $200$ pasien insomnia. Sebanyak $100$ pasien yang secara sukarela memilih masuk kelompok suplemen herbal melaporkan kenaikan skor kualitas tidur sebesar $45\\%$; namun sesuai protokol, seluruh pasien kelompok ini juga diwajibkan mematikan layar gawai selama dua jam sebelum tidur. Sementara itu, $100$ pasien kelompok pembanding tidak minum suplemen dan tidak diminta mematikan gawai sebelum tidur.</p>" +
                "<p>Tentukan apakah setiap pernyataan evaluasi metodologi argumen berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Studi ini membuktikan secara konklusif bahwa suplemen herbal merupakan penyebab tunggal kenaikan skor kualitas tidur sebesar 45%."
                },
                {
                  id: "R2",
                  html: "Kewajiban mematikan layar gawai dua jam sebelum tidur berperan sebagai variabel pengganggu (confounding factor) yang mengaburkan efek murni suplemen."
                },
                {
                  id: "R3",
                  html: "Validitas kesimpulan kausal studi ini akan meningkat tajam apabila pembagian kelompok dilakukan secara acak dan kelompok pembanding juga mematikan gawai dua jam sebelum tidur."
                },
                {
                  id: "R4",
                  html: "Kelemahan desain studi ini membuktikan secara pasti bahwa suplemen tidur herbal tersebut tidak memiliki efek biologis sama sekali."
                }
              ],
              ansB64: _e("1S-2B-3B-4S"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari cacat utama eksperimen: kelompok suplemen melakukan <span class="text-red-600 font-bold">2 hal sekaligus (minum suplemen + mematikan gawai 2 jam)</span>, sehingga efek keduanya tercampur.</li>' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Salah</span>):</strong> Tidak bisa diklaim sebagai "penyebab tunggal" karena ada efek mematikan layar gawai.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Benar</span>):</strong> Mematikan gawai adalah variabel pengganggu (<em>confounding factor</em>) yang mengaburkan hasil murni suplemen.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> Agar adil, pembagian kelompok harus acak dan kedua kelompok sama-sama mematikan gawai.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Salah</span>):</strong> Ingat jebakan logika: <span class="text-red-600 font-bold">"belum terbukti ampuh" $\\ne$ "terbukti pasti tidak ada efeknya"</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 28 -> W1-PU-L5-04 (Kuantitatif Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W1-PU-L5-04",
          level: 5,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pecahan, Persentase Bertahap, & Proporsi",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 25)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Dalam sebuah gudang distribusi terdapat sejumlah karton susu kemasan. Pada hari pertama, sebanyak $25\\%$ dari $\\frac{4}{5}$ total karton dikirim ke Toko A. Pada hari kedua, sebanyak $37{,}5\\%$ dari sisa karton di gudang dikirim ke Toko B. Jika setelah hari kedua masih tersisa $250$ karton di gudang, berapakah selisih banyak karton yang dikirim pada hari kedua dan hari pertama? <em>(Ketik hanya bilangan bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat tanpa satuan",
              ansB64: _e("50"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hafalkan pecahan istimewa: <span class="text-red-600 font-bold">$37{,}5\\% = \\frac{3}{8}$ dan $25\\% = \\frac{1}{4}$</span>.</li>' +
                  "<li>Hari 1 dikirim $= \\frac{1}{4} \\times \\frac{4}{5}N = \\frac{1}{5}N$, jadi sisa hari 1 $= \\frac{4}{5}N$.</li>" +
                  "<li>Hari 2 dikirim $= \\frac{3}{8} \\times \\frac{4}{5}N = \\frac{3}{10}N$, jadi sisa akhir $= \\frac{4}{5}N - \\frac{3}{10}N = \\frac{1}{2}N$.</li>" +
                  '<li>Karena $\\frac{1}{2}N = 250 \\implies$ <span class="text-red-600 font-bold">$N = 500$</span>. Maka Hari $1 = 100$, Hari $2 = 150$, dan selisihnya $= 150 - 100 =$ <span class="text-red-600 font-bold">$50$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Dalam sebuah gudang distribusi terdapat sejumlah karton susu kemasan. Pada hari pertama, sebanyak $20\\%$ dari $\\frac{5}{6}$ total karton dikirim ke Toko A. Pada hari kedua, sebanyak $40\\%$ dari sisa karton di gudang dikirim ke Toko B. Jika setelah hari kedua masih tersisa $180$ karton di gudang, berapakah selisih banyak karton yang dikirim pada hari kedua dan hari pertama? <em>(Ketik hanya bilangan bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat tanpa satuan",
              ansB64: _e("60"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ubah persen ke pecahan sederhana: <span class="text-red-600 font-bold">$20\\% = \\frac{1}{5}$ dan $40\\% = \\frac{2}{5}$</span>.</li>' +
                  "<li>Hari 1 dikirim $= \\frac{1}{5} \\times \\frac{5}{6}N = \\frac{1}{6}N$, jadi sisa hari 1 $= \\frac{5}{6}N$.</li>" +
                  "<li>Hari 2 dikirim $= \\frac{2}{5} \\times \\frac{5}{6}N = \\frac{2}{6}N$, jadi sisa akhir $= \\frac{5}{6}N - \\frac{2}{6}N = \\frac{3}{6}N = \\frac{1}{2}N$.</li>" +
                  '<li>Karena $\\frac{1}{2}N = 180 \\implies$ <span class="text-red-600 font-bold">$N = 360$</span>. Maka Hari $1 = 60$, Hari $2 = 120$, dan selisihnya $= 120 - 60 =$ <span class="text-red-600 font-bold">$60$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 29 -> W1-PU-L5-05 (Kuantitatif Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W1-PU-L5-05",
          level: 5,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pola Bilangan & Deret",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 24)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Suatu barisan bilangan acuan mengikuti pola operasi bertingkat berikut:</p>" +
                '<p class="text-center font-bold text-base tracking-wide py-1">$3,\\; 9,\\; 7,\\; 21,\\; 17,\\; 51,\\; 45,\\; \\dots$</p>' +
                "<p>Apabila sebuah barisan baru dimulai dari suku pertama $u_1 = 5$ dan mengikuti pola operasi yang persis sama dengan barisan acuan di atas, berapakah nilai suku ketujuh ($u_7$) pada barisan baru tersebut? <em>(Ketik hanya bilangan bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat tanpa spasi",
              ansB64: _e("99"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek operasi tiap lompatan barisan contoh: $3 \\xrightarrow{\\times 3} 9 \\xrightarrow{-2} 7 \\xrightarrow{\\times 3} 21 \\xrightarrow{-4} 17 \\xrightarrow{\\times 3} 51 \\xrightarrow{-6} 45$.</li>" +
                  '<li>Polanya adalah <span class="text-red-600 font-bold">$\\times 3$ bergantian dengan pengurangan bilangan genap ($-2, -4, -6$)</span>.</li>' +
                  '<li>Terapkan dari $u_1 = 5$ sampai suku ke-7: $5 \\xrightarrow{\\times 3} 15 \\xrightarrow{-2} 13 \\xrightarrow{\\times 3} 39 \\xrightarrow{-4} 35 \\xrightarrow{\\times 3} 105 \\xrightarrow{-6}$ <span class="text-red-600 font-bold">$99$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Suatu barisan bilangan acuan mengikuti pola operasi bertingkat berikut:</p>" +
                '<p class="text-center font-bold text-base tracking-wide py-1">$3,\\; 9,\\; 7,\\; 21,\\; 17,\\; 51,\\; 45,\\; \\dots$</p>' +
                "<p>Apabila sebuah barisan baru dimulai dari suku pertama $u_1 = 4$ dan mengikuti pola operasi yang persis sama dengan barisan acuan di atas, berapakah nilai suku ketujuh ($u_7$) pada barisan baru tersebut? <em>(Ketik hanya bilangan bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat tanpa spasi",
              ansB64: _e("72"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek operasi tiap lompatan barisan contoh: $3 \\xrightarrow{\\times 3} 9 \\xrightarrow{-2} 7 \\xrightarrow{\\times 3} 21 \\xrightarrow{-4} 17 \\xrightarrow{\\times 3} 51 \\xrightarrow{-6} 45$.</li>" +
                  '<li>Polanya adalah <span class="text-red-600 font-bold">$\\times 3$ bergantian dengan pengurangan bilangan genap ($-2, -4, -6$)</span>.</li>' +
                  '<li>Terapkan dari $u_1 = 4$ sampai suku ke-7: $4 \\xrightarrow{\\times 3} 12 \\xrightarrow{-2} 10 \\xrightarrow{\\times 3} 30 \\xrightarrow{-4} 26 \\xrightarrow{\\times 3} 78 \\xrightarrow{-6}$ <span class="text-red-600 font-bold">$72$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 30 -> W1-PU-L5-06 (Kuantitatif Bervarian A & B)
        {
          item_id: "W1-PU-L5-06",
          level: 5,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pola Bilangan & Deret",
          format: "PG_5",
          t_min: 10,
          t_soft: 80,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PU No. 24 & No. 25)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Banyak transaksi harian sebuah aplikasi belanja lokal selama lima hari pertama tercatat berturut-turut $6,\\; 10,\\; 18,\\; 30,\\; 46$ transaksi (mengikuti pola pertambahan selisih yang tetap). Jika sebanyak $30\\%$ dari transaksi khusus pada hari ketujuh berasal dari pengguna baru, berapakah banyak transaksi pengguna baru pada hari ketujuh tersebut?</p>",
              options: [
                { id: "OPT_A", html: "24 transaksi" },
                { id: "OPT_B", html: "27 transaksi" },
                { id: "OPT_C", html: "30 transaksi" },
                { id: "OPT_D", html: "63 transaksi" },
                { id: "OPT_E", html: "90 transaksi" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung selisih antarhari pada $6, 10, 18, 30, 46$: yaitu <span class="text-red-600 font-bold">$+4, +8, +12, +16$</span> (selalu bertambah $+4$).</li>' +
                  '<li>Lanjutkan sampai hari ke-7: Hari $6 = 46 + 20 = 66$, lalu Hari $7 = 66 + 24 =$ <span class="text-red-600 font-bold">$90$ transaksi</span>.</li>' +
                  '<li>Jangan berhenti di $90$ (jebakan)! Hitung $30\\%$-nya: $30\\% \\times 90 =$ <span class="text-red-600 font-bold">$27$ transaksi</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Banyak transaksi harian sebuah aplikasi belanja lokal selama lima hari pertama tercatat berturut-turut $16,\\; 20,\\; 28,\\; 40,\\; 56$ transaksi (mengikuti pola pertambahan selisih yang tetap). Jika sebanyak $25\\%$ dari transaksi khusus pada hari ketujuh berasal dari pengguna baru, berapakah banyak transaksi pengguna baru pada hari ketujuh tersebut?</p>",
              options: [
                { id: "OPT_A", html: "20 transaksi" },
                { id: "OPT_B", html: "25 transaksi" },
                { id: "OPT_C", html: "30 transaksi" },
                { id: "OPT_D", html: "75 transaksi" },
                { id: "OPT_E", html: "100 transaksi" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung selisih antarhari pada $16, 20, 28, 40, 56$: yaitu <span class="text-red-600 font-bold">$+4, +8, +12, +16$</span> (selalu bertambah $+4$).</li>' +
                  '<li>Lanjutkan sampai hari ke-7: Hari $6 = 56 + 20 = 76$, lalu Hari $7 = 76 + 24 =$ <span class="text-red-600 font-bold">$100$ transaksi</span>.</li>' +
                  '<li>Jangan berhenti di $100$ (jebakan)! Hitung $25\\%$-nya: $25\\% \\times 100 =$ <span class="text-red-600 font-bold">$25$ transaksi</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ]
    }
  };
})();
// END_OF_QUESTIONS_W1_PU_VERIFIED
