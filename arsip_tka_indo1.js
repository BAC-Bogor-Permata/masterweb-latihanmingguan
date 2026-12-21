(function () {
  "use strict";
  function _e(s) {
    return btoa(unescape(encodeURIComponent(s)));
  }

  window.ARSIP_BANK = window.ARSIP_BANK || {};

  var TEKS_1 =
    "<h4 class='font-bold text-slate-900 mb-2'>Teks I: Kecerdasan Buatan dalam Ranah Medis</h4>" +
    "<p class='mb-2'>Perkembangan kecerdasan buatan atau <em>artificial intelligence</em> (AI) kini telah merambah ranah medis melalui sistem gawai pintar dan peranti lunak penunjang diagnosis. Penggunaan teknologi ini diyakini mampu meningkatkan akurasi pendeteksian sel kanker secara dini, menggantikan beberapa metode manual yang memakan waktu lama. Kendati demikian, beberapa pakar mengingatkan adanya bias algoritma yang dapat memengaruhi objektivitas hasil analisis klinis di lapangan.</p>" +
    "<p>Integrasi sistem ini memerlukan standardisasi prosedur operasional yang ketat agar tidak menimbulkan malapraktik digital. Di Indonesia, regulasi mengenai adopsi teknologi kesehatan ini masih dalam tahap penggodokan draf akademis oleh kementerian terkait. Para akademisi berharap sinergi lintas sektor dapat mempercepat implementasi regulasi ini demi menjamin privasi data pasien yang diunggah ke peladen awan (<em>cloud server</em>).</p>";

  var TEKS_2 =
    "<h4 class='font-bold text-slate-900 mb-2'>Teks II: Gending di Balik Kabut Dusun</h4>" +
    "<p class='mb-2'>Bau kemenyan bercampur harum kembang setaman menyeruak dari arah pendapa, menyatu dengan embusan angin malam yang membawa hawa magis. Di sudut ruangan, Mbah Wiryo masih komat-kamit merapalkan mantra keselamatan, sementara jemarinya yang keriput sibuk memutar tasbih kayu cendana. Cahaya pelita yang temaram membuat bayang-bayang di dinding tampak menari-nari liar, menciptakan atmosfer yang semakin mencekam bagi siapa saja yang baru pertama kali singgah ke dusun terpencil itu.</p>" +
    "<p>Bagi Laras, gending Jawa yang mengalun lirih dari radio tua di sudut meja bukanlah sekadar hiburan pelepas penat. Melodi itu adalah penanda bahwa ritual bersih desa akan segera dimulai, sebuah upacara yang dipercaya dapat menolak bala dan mengembalikan kesuburan tanah mereka yang kian meranggas. Di tengah modernitas yang mulai merayap masuk ke desanya melalui gawai pintar anak-anak muda, Laras memilih untuk tetap setia merawat tradisi leluhur ini.</p>";

  var TEKS_3 =
    "<h4 class='font-bold text-slate-900 mb-2'>Teks III: Paradoks Gentrifikasi Urban</h4>" +
    "<p class='mb-2'>Fenomena gentrifikasi di kawasan urban historis kini memicu perdebatan sengit di kalangan sosiolog dan perencana kota. Proses ini ditandai dengan migrasi penduduk kelas menengah-atas ke wilayah substandar, yang kemudian diikuti dengan peningkatan nilai properti dan perubahan estetika lokal secara signifikan. Di satu sisi, proses eksklusi sosial secara tidak langsung terjadi ketika warga lokal kelas bawah terpaksa angkat kaki karena tidak mampu membayar pajak bumi dan bangunan yang melambung tinggi.</p>" +
    "<p>Dari perspektif ekonomi makro, revitalisasi ini mendatangkan stimulus berupa masuknya investasi baru dan pembukaan lapangan kerja kreatif. Kedai kopi estetis dan ruang komunal kini menjamur di sudut-sudut jalan yang dulunya kumuh. Namun, akselerasi kapitalisasi ini sering kali mengorbankan kohesi sosial asli yang telah terpelihara selama puluhan tahun, menggantikannya dengan interaksi transaksional yang dingin dan berjarak.</p>";

  var TEKS_4 =
    "<h4 class='font-bold text-slate-900 mb-2'>Teks IV: Lingkaran Setan Eutrofikasi</h4>" +
    "<p class='mb-2'>Eutrofikasi merupakan masalah ekologi serius yang disebabkan oleh akumulasi nutrien berlebih, khususnya fosfat dan nitrogen, di dalam badan air. Fenomena ini sering kali dipicu oleh limpasan pupuk pertanian secara masif dan pembuangan limbah domestik tanpa pengolahan awal. Akibatnya, terjadi ledakan populasi alga (<em>algal bloom</em>) yang menghalangi penetrasi sinar matahari ke dalam kolom air dan mengganggu proses fotosintesis tumbuhan air.</p>" +
    "<p>Ketika massa alga tersebut mati, proses dekomposisi oleh bakteri aerobik akan mengonsumsi oksigen terlarut (<em>dissolved oxygen</em>) secara drastis hingga mencapai titik kritis. Kondisi anoksia ini menyebabkan kematian massal fauna air seperti ikan dan benthos, yang pada gilirannya merusak rantai makanan lokal secara permanen. Tanpa adanya remediasi lingkungan yang sistematis, ekosistem perairan tersebut akan berubah menjadi zona mati (<em>dead zone</em>) yang kehilangan kapasitas daya dukungnya.</p>";

  var data = {
    kode_arsip: "TKA INDO1",
    title: "TKA Bahasa Indonesia — Pemahaman Tekstual (TKA INDO1)",
    periode: "20-26 Juli 2026",
    items: [
      {
        no: 1,
        topik: "Pemahaman Tekstual",
        subtopik: "Kata Serapan Baku (EYD V)",
        format: "PG_5",
        passageHtml: TEKS_1,
        promptHtml:
          "<p>Berdasarkan Teks I, manakah kelompok kata di bawah ini yang semuanya merupakan kata serapan asing yang ditulis dengan <strong>ejaan yang baku</strong> sesuai dengan PUEBI / EYD V?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "standardisasi, diagnosis, analisis" },
          { id: "OPT_B", label: "B", html: "standarisasi, diagnosa, analisa" },
          { id: "OPT_C", label: "C", html: "standaritas, diagnosa, analisis" },
          { id: "OPT_D", label: "D", html: "standardisasi, diagnosa, analisa" },
          { id: "OPT_E", label: "E", html: "standarisasi, diagnosis, analisa" }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Opsi A (standardisasi, diagnosis, analisis)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cek tiga kata serapan baku wajib hafal di KBBI &amp; EYD V: <span class='text-red-600 font-bold'>standardisasi</span> (bukan standarisasi), <span class='text-red-600 font-bold'>diagnosis</span> (bukan diagnosa), dan <span class='text-red-600 font-bold'>analisis</span> (bukan analisa).</li>" +
          "<li>Hanya Opsi A yang menuliskan ketiga kata tersebut secara baku seluruhnya.</li>" +
          "</ol>"
        )
      },
      {
        no: 2,
        topik: "Pemahaman Tekstual",
        subtopik: "Verifikasi Informasi Eksplisit",
        format: "PGK_TABEL",
        passageHtml: TEKS_1,
        promptHtml:
          "<p>Tentukan apakah setiap pernyataan mengenai perkembangan teknologi kesehatan berikut bernilai <strong>Benar</strong> atau <strong>Salah</strong> berdasarkan informasi dalam Teks I!</p>",
        rows: [
          { id: "R1", html: "Regulasi teknologi kesehatan saat ini sudah disahkan secara resmi oleh kementerian terkait." },
          { id: "R2", html: "Peladen awan (<em>cloud server</em>) digunakan sebagai media penyimpanan data pasien yang memerlukan jaminan privasi." },
          { id: "R3", html: "Para pakar sangat mengkhawatirkan terjadinya malapraktik digital akibat ketiadaan standardisasi prosedur." }
        ],
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        ansB64: _e("1S-2B-3B"),
        correctLabel: "1-Salah, 2-Benar, 3-Benar",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li><strong>Baris 1 (Salah):</strong> Teks menyebut regulasi masih dalam tahap <span class='text-red-600 font-bold'>\"penggodokan draf akademis\"</span>, jadi belum disahkan.</li>" +
          "<li><strong>Baris 2 (Benar):</strong> Sesuai kalimat akhir P2 mengenai jaminan privasi data pasien di <span class='text-red-600 font-bold'>peladen awan</span>.</li>" +
          "<li><strong>Baris 3 (Benar):</strong> P2 menegaskan perlu standardisasi prosedur ketat agar tidak menimbulkan <span class='text-red-600 font-bold'>malapraktik digital</span>.</li>" +
          "</ol>"
        )
      },
      {
        no: 3,
        topik: "Pemahaman Tekstual",
        subtopik: "Bagan Alir Hubungan Antargagasan",
        format: "PG_5",
        passageHtml: TEKS_1,
        promptHtml:
          "<p>Apabila bagian-bagian penting dari Teks I dipetakan menjadi sebuah bagan alir perkembangan isu, bagan manakah yang paling akurat menggambarkan hubungan logis antargagasan dalam teks tersebut?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Perkembangan AI Medis → Bias Algoritma → Regulasi dan Privasi Data Pasien" },
          { id: "OPT_B", label: "B", html: "Pendeteksian Kanker → Regulasi Kementerian → Penggodokan Draf Akademis" },
          { id: "OPT_C", label: "C", html: "Malapraktik Digital → Standardisasi Prosedur → Sinergi Akademisi" },
          { id: "OPT_D", label: "D", html: "Peladen Awan → Pengunggahan Data → Penghapusan Bias Algoritma" },
          { id: "OPT_E", label: "E", html: "Diagnosis Klinis → Gawai Pintar → Penghapusan Metode Manual" }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Opsi A",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Ikuti alur logis P1 ke P2: dimulai dari <span class='text-red-600 font-bold'>perkembangan AI medis</span> $\\rightarrow$ memunculkan risiko <span class='text-red-600 font-bold'>bias algoritma</span> $\\rightarrow$ diatasi lewat <span class='text-red-600 font-bold'>regulasi &amp; jaminan privasi data pasien</span>.</li>" +
          "<li>Opsi lain membalik urutan atau hanya mengambil frasa terpisah. Jadi jawabannya Opsi A.</li>" +
          "</ol>"
        )
      },
      {
        no: 4,
        topik: "Pemahaman Tekstual (Fiksi)",
        subtopik: "Latar Tempat & Sosial Budaya",
        format: "PG_5",
        passageHtml: TEKS_2,
        promptHtml:
          "<p>Penggunaan kosakata khusus seperti <em>\"pendapa\"</em>, <em>\"gending\"</em>, dan <em>\"bersih desa\"</em> dalam teks fiksi di atas secara efektif membangun latar tempat dan latar sosial budaya berupa ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Kawasan urban modern dengan tradisi yang telah punah." },
          { id: "OPT_B", label: "B", html: "Dusun tradisional di Jawa yang masih kental dengan kepercayaan mistis dan adat leluhur." },
          { id: "OPT_C", label: "C", html: "Istana kerajaan kuno pada masa kejayaan Hindu-Buddha." },
          { id: "OPT_D", label: "D", html: "Wilayah pegunungan yang terisolasi dari peradaban luar sepenuhnya." },
          { id: "OPT_E", label: "E", html: "Komunitas pesisir pantai yang menggantungkan hidup pada sektor kelautan." }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Tiga kata kunci budaya Jawa (<span class='text-red-600 font-bold'>pendapa, gending, bersih desa</span>) ditambah kata \"dusun terpencil\" dan \"hawa magis\" langsung menunjuk pada <span class='text-red-600 font-bold'>dusun tradisional Jawa yang kental adat &amp; mistis</span>.</li>" +
          "<li>Opsi D salah karena gawai pintar anak muda sudah masuk (tidak terisolasi sepenuhnya). Jawaban tepat: Opsi B.</li>" +
          "</ol>"
        )
      },
      {
        no: 5,
        topik: "Pemahaman Tekstual (Fiksi)",
        subtopik: "Penokohan & Watak Tokoh",
        format: "PGK_MULTI_2",
        passageHtml: TEKS_2,
        promptHtml:
          "<p>Berdasarkan pilihan kosakata dan tindakan yang digambarkan dalam teks fiksi tersebut, manakah <strong>DUA</strong> karakter atau sifat Laras yang paling menonjol?</p>",
        options: [
          { id: "P1", label: "", html: "Konservatif dan teguh pendirian dalam menjaga adat istiadat leluhur." },
          { id: "P2", label: "", html: "Keras kepala dan menolak semua bentuk kemajuan teknologi secara radikal." },
          { id: "P3", label: "", html: "Peduli terhadap kelestarian budaya lokal di tengah gempuran modernitas." },
          { id: "P4", label: "", html: "Penakut dan mudah terpengaruh oleh suasana mistis di sekitarnya." },
          { id: "P5", label: "", html: "Ambisius untuk menjadi pemimpin upacara adat bersih desa berikutnya." }
        ],
        ansB64: _e("P1+P3"),
        correctLabel: "Pernyataan 1 dan 3",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Bukti kalimat penutup P2: Laras <span class='text-red-600 font-bold'>\"memilih untuk tetap setia merawat tradisi leluhur\"</span> di tengah masuknya modernitas.</li>" +
          "<li>Ini tepat mencerminkan sifat <span class='text-red-600 font-bold'>teguh menjaga adat (1)</span> dan <span class='text-red-600 font-bold'>peduli kelestarian budaya lokal (3)</span>.</li>" +
          "<li>Awas jebakan pernyataan 2: teks tidak menyebut ia menolak teknologi secara radikal.</li>" +
          "</ol>"
        )
      },
      {
        no: 6,
        topik: "Pemahaman Tekstual (Fiksi)",
        subtopik: "Kerangka Karangan Naratif",
        format: "PG_5",
        passageHtml: TEKS_2,
        promptHtml:
          "<p>Jika Anda ingin menyusun kerangka karangan untuk mengembangkan paragraf fiksi di atas menjadi sebuah cerita pendek yang utuh, susunan bagian penting manakah yang paling runtut dan logis?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Pengenalan suasana mistis pendapa → Pengenalan tokoh Laras dan maknanya bagi tradisi → Konflik masuknya modernitas gawai → Puncak acara bersih desa." },
          { id: "OPT_B", label: "B", html: "Masa lalu dusun yang makmur → Mbah Wiryo merapalkan mantra → Laras membeli radio tua → Penutupan bersih desa." },
          { id: "OPT_C", label: "C", html: "Dampak gawai pintar pada remaja → Penjelasan fungsi kemenyan → Pembuatan pendapa baru → Solusi kesuburan tanah." },
          { id: "OPT_D", label: "D", html: "Konflik Laras dan Mbah Wiryo → Latar belakang gending Jawa → Pembelian tasbih cendana → Ritual selesai." },
          { id: "OPT_E", label: "E", html: "Pengenalan radio tua Laras → Penurunan hasil panen → Masuknya turis asing → Mbah Wiryo pensiun." }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Opsi A",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Struktur cerpen yang runtut mengikuti urutan teks: <span class='text-red-600 font-bold'>Orientasi</span> (suasana mistis pendapa) $\\rightarrow$ <span class='text-red-600 font-bold'>Tokoh</span> (Laras &amp; tradisi) $\\rightarrow$ <span class='text-red-600 font-bold'>Konflik</span> (modernitas gawai) $\\rightarrow$ <span class='text-red-600 font-bold'>Klimaks/Resolusi</span> (puncak bersih desa).</li>" +
          "<li>Hanya Opsi A yang alurnya utuh tanpa mengarang peristiwa di luar teks.</li>" +
          "</ol>"
        )
      },
      {
        no: 7,
        topik: "Pemahaman Tekstual",
        subtopik: "Kosakata Serapan Bidang Ilmu",
        format: "PG_5",
        passageHtml: TEKS_3,
        promptHtml:
          "<p>Kata-kata serapan dari bahasa asing yang digunakan khusus dalam bidang <strong>sosiologi dan tata kota</strong> pada Teks III di atas adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "gentrifikasi, urban, kohesi" },
          { id: "OPT_B", label: "B", html: "estetika, properti, investasi" },
          { id: "OPT_C", label: "C", html: "stimulus, sosiolog, kapitalisasi" },
          { id: "OPT_D", label: "D", html: "eksklusi, makro, komunal" },
          { id: "OPT_E", label: "E", html: "migrasi, akselerasi, transaksional" }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Opsi A (gentrifikasi, urban, kohesi)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cek bidang masing-masing istilah: <span class='text-red-600 font-bold'>gentrifikasi</span> (perubahan demografi tata kota), <span class='text-red-600 font-bold'>urban</span> (perkotaan), dan <span class='text-red-600 font-bold'>kohesi</span> (ikatan sosial/sosiologi).</li>" +
          "<li>Opsi B, C, D, dan E tercampur istilah ekonomi/keuangan (investasi, makro, kapitalisasi) atau istilah umum (akselerasi). Jawaban: Opsi A.</li>" +
          "</ol>"
        )
      },
      {
        no: 8,
        topik: "Pemahaman Tekstual",
        subtopik: "Makna Istilah Ilmiah Kontekstual",
        format: "PGK_TABEL",
        passageHtml: TEKS_3,
        promptHtml:
          "<p>Tentukan apakah pernyataan berikut <strong>Benar</strong> atau <strong>Salah</strong> mengenai fenomena gentrifikasi berdasarkan kata-kata kunci ilmiah dalam Teks III!</p>",
        rows: [
          { id: "R1", html: "Kosakata \"eksklusi sosial\" menunjukkan dampak positif yang dirasakan oleh warga lokal kelas bawah." },
          { id: "R2", html: "Kata \"stimulus\" dalam teks merujuk pada dorongan ekonomi berupa masuknya investasi baru di kawasan urban." },
          { id: "R3", html: "Penggunaan frasa \"akselerasi kapitalisasi\" menggambarkan proses pelambatan pertumbuhan modal di kawasan kumuh." }
        ],
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        ansB64: _e("1S-2B-3S"),
        correctLabel: "1-Salah, 2-Benar, 3-Salah",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li><strong>Baris 1 (Salah):</strong> <span class='text-red-600 font-bold'>Eksklusi sosial</span> berarti peminggiran warga lokal yang terpaksa angkat kaki (dampak negatif, bukan positif).</li>" +
          "<li><strong>Baris 2 (Benar):</strong> P2 eksplisit menyebut <span class='text-red-600 font-bold'>stimulus berupa masuknya investasi baru</span>.</li>" +
          "<li><strong>Baris 3 (Salah):</strong> <span class='text-red-600 font-bold'>Akselerasi</span> berarti percepatan, bukan pelambatan!</li>" +
          "</ol>"
        )
      },
      {
        no: 9,
        topik: "Pemahaman Tekstual",
        subtopik: "Klasifikasi & Diagram Perbandingan",
        format: "PG_5",
        passageHtml: TEKS_3,
        promptHtml:
          "<p>Jika teks di atas dikonversi menjadi diagram perbandingan dampak, pengelompokan fakta penting manakah yang paling representatif?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "<strong>Dampak Positif:</strong> Eksklusi sosial, Peningkatan pajak &nbsp;|&nbsp; <strong>Dampak Negatif:</strong> Stimulus ekonomi, Ruang komunal" },
          { id: "OPT_B", label: "B", html: "<strong>Dampak Positif:</strong> Peningkatan nilai properti, Lapangan kerja kreatif &nbsp;|&nbsp; <strong>Dampak Negatif:</strong> Eksklusi sosial, Kehilangan kohesi sosial" },
          { id: "OPT_C", label: "C", html: "<strong>Dampak Positif:</strong> Perubahan estetika lokal, Migrasi penduduk &nbsp;|&nbsp; <strong>Dampak Negatif:</strong> Pajak bumi dan bangunan, Interaksi transaksional" },
          { id: "OPT_D", label: "D", html: "<strong>Dampak Positif:</strong> Invasi sosiolog, Estetika kedai kopi &nbsp;|&nbsp; <strong>Dampak Negatif:</strong> Nilai properti melambung, Kota menjadi kumuh" },
          { id: "OPT_E", label: "E", html: "<strong>Dampak Positif:</strong> Pengurangan kelas menengah, Nilai estetis &nbsp;|&nbsp; <strong>Dampak Negatif:</strong> Hilangnya ruang publik, Akselerasi ekonomi" }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Pilah dampak di Teks III secara seimbang:<br>• <span class='text-red-600 font-bold'>Positif:</span> peningkatan nilai properti, investasi baru, lapangan kerja kreatif.<br>• <span class='text-red-600 font-bold'>Negatif:</span> eksklusi sosial (warga tersisih), hilangnya kohesi sosial.</li>" +
          "<li>Pasangan paling tepat dan akurat adalah Opsi B.</li>" +
          "</ol>"
        )
      },
      {
        no: 10,
        topik: "Pemahaman Tekstual",
        subtopik: "Rantai Sebab-Akibat Proses Ilmiah",
        format: "PG_5",
        passageHtml: TEKS_4,
        promptHtml:
          "<p>Berdasarkan deskripsi proses rantai sebab-akibat dalam Teks IV, bagan alir manakah yang paling akurat menggambarkan proses terjadinya <strong>zona mati (<em>dead zone</em>)</strong> akibat eutrofikasi?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Akumulasi nutrien → Ledakan populasi alga → Kematian alga &amp; dekomposisi → Penurunan oksigen terlarut → Kematian fauna air → Zona mati." },
          { id: "OPT_B", label: "B", html: "Limpasan pupuk → Kematian alga → Fotosintesis meningkat → Ledakan fauna air → Zona mati." },
          { id: "OPT_C", label: "C", html: "Pembuangan limbah → Oksigen terlarut melimpah → Dekomposisi melambat → Penetrasi matahari terhalang → Zona mati." },
          { id: "OPT_D", label: "D", html: "Akumulasi fosfat → Bakteri aerobik mati → Alga tumbuh subur → Remediasi lingkungan → Zona mati." },
          { id: "OPT_E", label: "E", html: "Kematian benthos → Akumulasi nitrogen → <em>Algal bloom</em> → Penurunan suhu air → Zona mati." }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Opsi A",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Ikuti rantai kausalitas P1 ke P2: <span class='text-red-600 font-bold'>akumulasi nutrien</span> (fosfat/nitrogen) $\\rightarrow$ <span class='text-red-600 font-bold'>algal bloom</span> $\\rightarrow$ alga mati &amp; dekomposisi bakteri aerob $\\rightarrow$ <span class='text-red-600 font-bold'>oksigen terlarut anjlok</span> (anoksia) $\\rightarrow$ fauna air mati massal $\\rightarrow$ <span class='text-red-600 font-bold'>zona mati</span>.</li>" +
          "<li>Urutan yang 100% cocok tanpa membalik sebab-akibat adalah Opsi A.</li>" +
          "</ol>"
        )
      }
    ]
  };

  window.ARSIP_BANK["TKA INDO1"] = data;
  window.ARSIP_BANK["TKAINDO1"] = data;
})();