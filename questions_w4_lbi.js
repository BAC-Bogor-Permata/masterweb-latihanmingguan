(function () {
  "use strict";

  /**
   * Helper encoder Base64 UTF-8 aman untuk teks Bahasa Indonesia & simbol sains/matematika.
   * Mencegah error dekode Base64 saat dibaca oleh decodeUtf8Base64() di index.html.
   */
  function _e(s) {
    return btoa(unescape(encodeURIComponent(String(s))));
  }

  window.LATIHAN_PASSAGES = window.LATIHAN_PASSAGES || {};
  window.LATIHAN_BANK = window.LATIHAN_BANK || {};

  /* ==========================================================================
     10 WACANA UTUH LINTAS DISIPLIN — TAMPIL PERSISTEN VIA passage_id
  ========================================================================== */

  // Wacana L1-A (Teks 2 TO-1 Prosus Inten — Cara Kerja Enzim | No. 1–3)
  window.LATIHAN_PASSAGES["W4-LBI-L1-A"] = {
    title: "Wacana L1-A • Cara Kerja Enzim",
    html:
      "<p>Enzim adalah protein yang berfungsi sebagai biokatalisator yang mempercepat reaksi kimia, baik di dalam sel maupun di luar sel dalam tubuh, tanpa ikut bereaksi. Enzim bekerja dengan cara menempel pada substrat di bagian yang disebut sisi aktif (<em>active site</em>), membentuk kompleks enzim-substrat, lalu mengubah substrat menjadi produk.</p>" +
      "<p>Setiap enzim bersifat spesifik, artinya hanya dapat bekerja pada satu jenis substrat. Misalnya, enzim amilase hanya memecah amilum, sedangkan enzim protease hanya memecah protein.</p>" +
      "<p>Aktivitas enzim dipengaruhi oleh suhu dan pH. Setiap enzim memiliki suhu dan pH optimum. Pada suhu yang terlalu tinggi atau pH terlalu ekstrem (asam atau basa kuat), enzim dapat mengalami denaturasi, yaitu perubahan bentuk sisi aktif sehingga tidak dapat berikatan dengan substrat. Denaturasi bersifat ireversibel (permanen). Sementara itu, pada suhu terlalu rendah, enzim menjadi tidak aktif (inaktif).</p>" +
      "<p>Selain itu, konsentrasi substrat, konsentrasi enzim, dan zat penghambat juga memengaruhi laju reaksi. Semakin tinggi konsentrasi substrat, laju reaksi meningkat hingga mencapai titik jenuh saat semua sisi aktif enzim terisi penuh.</p>"
  };

  // Wacana L1-B (Teks 8 TO-1 Prosus Inten — Badai & Upaya Mitigasi | No. 4–6)
  window.LATIHAN_PASSAGES["W4-LBI-L1-B"] = {
    title: "Wacana L1-B • Badai & Upaya Mitigasi",
    html:
      "<p>Badai atau angin topan di Indonesia adalah bencana alam yang dapat menimbulkan kerusakan besar serta ancaman bagi kehidupan manusia. Fenomena ini diakibatkan oleh ketidakseimbangan tekanan udara di atmosfer dan dipicu oleh suhu permukaan air laut yang tinggi serta kelembapan udara sebagai sumber energi penggerak badai. Dengan kecepatan angin mencapai 250 kilometer per jam, badai tidak hanya menghancurkan infrastruktur, tetapi juga menyebabkan korban jiwa yang signifikan.</p>" +
      "<p>Faktor hidrometeorologi, seperti kelembapan udara dan perubahan suhu di atmosfer, berperan besar dalam pembentukan badai. Proses kondensasi uap air menghasilkan energi panas yang terakumulasi dan menciptakan angin kencang, kilat, dan hujan lebat. Oleh karena itu, perubahan iklim global meningkatkan suhu permukaan laut sehingga memperbesar potensi badai yang lebih sering dan dahsyat.</p>" +
      "<p>Upaya mitigasi untuk mengurangi dampak badai menjadi sangat penting. Teknologi pemantauan cuaca, seperti satelit dan radar, dapat digunakan untuk mendeteksi potensi badai sejak dini. Selain itu, edukasi masyarakat tentang tanda-tanda awal badai dan tindakan penyelamatan dapat menyelamatkan banyak nyawa. Adaptasi juga diperlukan, seperti pembangunan infrastruktur yang tahan badai dan pengelolaan wilayah pesisir dengan bijak.</p>"
  };

  // Wacana L2-A (Teks 3 TO-1 Prosus Inten — Fenomena K-Pop & Peluang Bisnis | No. 7–9)
  window.LATIHAN_PASSAGES["W4-LBI-L2-A"] = {
    title: "Wacana L2-A • Fenomena K-Pop & Peluang Bisnis",
    html:
      "<p>Banyak alasan para penggemar K-Pop melirik album musik langsung dari Korea. Salah satunya adalah variasi serta pembaruan album K-Pop yang cukup cepat dan orisinalitasnya yang terjamin dari para pemasok terbesar di Korea itu sendiri. Lima tahun terakhir ini, K-Pop sangat mendunia hingga menjadi fenomena globalisasi budaya, termasuk di Indonesia. Penggemar K-Pop cenderung membelanjakan uang yang mereka miliki untuk para idola yang mereka senangi. Salah satu contohnya adalah membeli suvenir resmi (<em>merchandise</em>) yang dijual oleh agensi yang menaungi idola tersebut. Kegandrungan akan musik K-Pop membawa dampak tersendiri bagi penggemarnya sehingga banyak pihak menjadikannya peluang bisnis yang sangat besar, baik di bidang fesyen, kecantikan, maupun industri kreatif.</p>" +
      "<p>Daya tarik K-Pop yang menyuguhkan paket lengkap dari sisi musik, visual artis, dan aksi panggung merupakan faktor utama penggemar jatuh hati. Dari segi bisnis, penggemar yang mencari tempat jual <em>merchandise</em> K-Pop banyak datang dari kalangan pelajar dan mahasiswa. Oleh karena itu, tersedia beragam jenis <em>merchandise</em> K-Pop dengan rentang harga yang bervariasi. Pelaku usaha pun berlomba-lomba mengembangkan ide kreatif untuk memproduksi suvenir yang berhubungan dengan K-Pop.</p>" +
      "<p>Di samping itu, ada beberapa hal yang perlu diperhatikan ketika terjun ke bisnis <em>merchandise</em> K-Pop. Karena loyalitas penggemar sangat tinggi, pelaku usaha harus betul-betul menghadirkan barang dengan kualitas yang baik. Penggemar rela mengeluarkan uang dengan harapan mendapat kualitas barang yang sebanding. Dari situlah kepercayaan pelanggan terbangun. Bonusnya, jika mereka puas dengan pelayanan, mereka akan merekomendasikan toko tersebut kepada komunitas penggemarnya (<em>fanbase</em>).</p>"
  };

  // Wacana L2-B (Teks 7 TO-1 Prosus Inten — Aluminium sebagai Material Industri | No. 10–12)
  window.LATIHAN_PASSAGES["W4-LBI-L2-B"] = {
    title: "Wacana L2-B • Aluminium sebagai Material Industri",
    html:
      "<p>Aluminium adalah logam ringan yang sangat penting peranannya dalam kehidupan manusia. Aluminium merupakan unsur kimia golongan IIIA dalam sistem periodik unsur dengan nomor atom 13 dan berat atom 26,9815 sma. Di udara bebas, aluminium mudah teroksidasi membentuk lapisan tipis oksida ($\\text{Al}_2\\text{O}_3$) yang tahan terhadap karat. Aluminium bersifat amfoter sehingga dapat terkorosi dalam larutan asam maupun basa kuat, tetapi stabil pada pH 4&ndash;8 berkat lapisan pelindung oksidanya. Aluminium murni bersifat lunak dan mudah diolah&mdash;dapat ditempa, digulung, maupun dicetak menjadi pelat tipis dan kawat. Karena stabil, aman, dan higienis, aluminium banyak dipakai untuk peralatan dapur serta industri. Selain itu, aluminium merupakan konduktor panas dan listrik yang baik.</p>" +
      "<p>Alumina ($\\text{Al}_2\\text{O}_3$) yang dipakai sebagai bahan baku peleburan aluminium memiliki kemurnian lebih dari 98% dengan zat pengotor seperti $\\text{Fe}_2\\text{O}_3$, $\\text{SiO}_2$, $\\text{Na}_2\\text{O}$, $\\text{TiO}_2$, $\\text{CaO}$, dan $\\text{P}_2\\text{O}_5$. Kriolit ($\\text{Na}_3\\text{AlF}_6$) digunakan sebagai elektrolit sekaligus pelarut alumina karena mampu menurunkan titik lebur alumina tanpa mengurangi kualitas aluminium yang dihasilkan.</p>" +
      "<p>Meskipun unggul karena bobotnya ringan namun kokoh, tahan korosi, penghantar panas-listrik yang baik, dan ramah lingkungan, aluminium memiliki beberapa kelemahan. Tantangan utamanya adalah biaya produksi yang relatif tinggi dibandingkan beberapa logam lain. Selain itu, dalam bentuk murni aluminium lebih rentan daripada baja sehingga pada aplikasi tertentu harus dicampur dengan elemen lain (paduan) untuk mencapai kekuatan yang diinginkan.</p>"
  };

  // Wacana L3-A (Teks 1 TO-1 Prosus Inten — Dinamika Pergerakan Nasional | No. 13–15)
  window.LATIHAN_PASSAGES["W4-LBI-L3-A"] = {
    title: "Wacana L3-A • Dinamika Pergerakan Nasional",
    html:
      "<p>Perubahan perjuangan dari perang fisik kedaerahan menjadi gerakan modern yang teratur bermula dari Politik Etis Belanda. Sekolah-sekolah Belanda yang awalnya ditujukan untuk membalas budi justru melahirkan kaum terpelajar yang sadar akan rasa kebangsaan. Kesadaran ini makin kuat berkat kemenangan Jepang atas Rusia pada 1905 dan masuknya berbagai paham baru dari luar negeri (seperti nasionalisme, Islamisme, dan marxisme). Hal tersebut melahirkan berbagai organisasi perjuangan seperti Budi Utomo dan Sarekat Islam.</p>" +
      "<p>Taktik perjuangan sempat berubah-ubah karena tekanan keras pemerintah Belanda. Setelah pemberontakan PKI 1926 ditumpas dan para tokohnya diasingkan, organisasi seperti PNI yang awalnya bersikap nonkooperatif (menolak kerja sama) mulai ditekan dengan aturan larangan berbicara dan berkumpul. Memasuki era 1930-an, banyak tokoh akhirnya memilih bersikap kooperatif (mau bekerja sama lewat dewan perwakilan rakyat/<em>Volksraad</em>) sebagai langkah realistis karena kekuatan pejuang saat itu belum sebanding dengan kekuatan militer kolonial Belanda.</p>" +
      "<p>Kedatangan Jepang pada 1942 meruntuhkan kekuasaan Belanda. Meskipun masa Jepang penuh kerja paksa (<em>romusha</em>), Jepang secara tidak sengaja memberi pelatihan militer kepada pemuda serta meresmikan penggunaan bahasa Indonesia. Ketika Jepang kalah pada Agustus 1945 dan terjadi kekosongan kekuasaan, perbedaan pendapat antara Golongan Muda dan Golongan Tua memicu Peristiwa Rengasdengklok. Akhirnya, Proklamasi 17 Agustus 1945 terwujud sebagai aksi sepihak bangsa Indonesia dalam memanfaatkan situasi dunia yang sedang bimbang.</p>"
  };

  // Wacana L3-B (Teks 6 TO-1 Prosus Inten — Dinamika Kasus Perceraian 2025 | No. 16–18)
  window.LATIHAN_PASSAGES["W4-LBI-L3-B"] = {
    title: "Wacana L3-B • Dinamika Kasus Perceraian 2025",
    html:
      "<p>Meningkatnya kasus perceraian di Indonesia merupakan gejala sosial yang meresahkan. Angka perceraian pada tahun 2025 menunjukkan peningkatan signifikan mencapai 438.168 kasus, atau naik 11,03% dibandingkan tahun sebelumnya. Badan Pusat Statistik (BPS) mencatat bahwa fenomena ini didominasi oleh cerai gugat yang diajukan oleh pihak istri, dengan proporsi mencapai 79% dari total kasus. Data ini mengindikasikan adanya pergeseran dinamika dalam relasi rumah tangga, yakni perempuan semakin berani mengambil langkah hukum untuk keluar dari hubungan yang dianggap tidak lagi sehat atau merugikan. Peningkatan angka ini terjadi di tengah fluktuasi beberapa tahun terakhir, dengan rekor tertinggi pernah tercatat pada tahun 2022 sebanyak 516.344 kasus.</p>" +
      "<p>Para peneliti dan pakar menyoroti berbagai faktor di balik lonjakan ini. Secara umum, perselisihan dan pertengkaran terus-menerus menjadi penyebab utama, mencapai 64,4% dari total perceraian pada 2025. Di balik konflik berkepanjangan, masalah ekonomi menjadi pemicu yang tak kalah penting, dengan 105.727 kasus disebabkan oleh tekanan finansial, seperti kehilangan pekerjaan (PHK), pendapatan tidak stabil, hingga jeratan utang pinjaman daring. Bahkan, dalam beberapa kasus, ketimpangan ekonomi ketika istri memiliki pendapatan lebih tinggi daripada suami juga disebut memicu ketidakharmonisan. Hal ini menunjukkan bahwa ketahanan keluarga tidak hanya bergantung pada komunikasi, tetapi juga fondasi ekonomi yang kokoh.</p>" +
      "<p>Meningkatnya kesadaran hukum dan otonomi perempuan menjadi sisi lain dari fenomena ini yang tecermin dari dominasi gugatan cerai pihak istri. Perubahan sosial, seperti meningkatnya tingkat pendidikan dan partisipasi perempuan dalam dunia kerja, membuat mereka lebih mandiri dan tidak lagi menggantungkan hidup sepenuhnya pada pasangan. Meskipun angka perceraian meningkat, para pakar menekankan bahwa langkah menekan angka ini tidak boleh diartikan sebagai upaya memaksa perempuan bertahan dalam situasi tidak aman, terutama yang melibatkan kekerasan dalam rumah tangga (KDRT). Pendekatan komprehensif diperlukan, seperti memperluas program bimbingan perkawinan hingga fase pascapernikahan serta membangun sistem perlindungan sosial dan penegakan kewajiban nafkah yang lebih efektif.</p>"
  };

  // Wacana L4-A (Teks 5 TO-1 Prosus Inten — Puisi "Bahasa, Bangsa" Karya Muhammad Yamin | No. 19–21)
  window.LATIHAN_PASSAGES["W4-LBI-L4-A"] = {
    title: 'Wacana L4-A • Puisi "Bahasa, Bangsa" (Muhammad Yamin)',
    html:
      '<div class="space-y-4 italic text-slate-800">' +
        '<p class="not-italic font-extrabold text-slate-900 tracking-wide uppercase text-sm">BAHASA, BANGSA <span class="font-semibold normal-case text-slate-600">(Muhammad Yamin)</span></p>' +
        "<p>Selagi kecil berusia muda,<br>Tidur si anak di pangkuan bunda,<br>Ibu bernyanyi, lagu dan dendang,<br>Memuji si anak banyaknya sedang.</p>" +
        "<p>Berbuai sayang malam dan siang,<br>Buaian tergantung di tanah moyang,<br>Terlahir di bangsa, berbahasa sendiri,<br>Diapit keluarga kanan dan kiri.</p>" +
        "<p>Besar budiman di tanah Melayu,<br>Berduka suka, sertakan sayu,<br>Perasaan serikat menjadi berpadu,<br>Dalam bahasanya, permai merdu.</p>" +
        "<p>Meratap menangis bersuka raya,<br>Dalam bahagia bala dan baya,<br>Bernafas kita pemanjangkan nyawa,<br><strong>Dalam bahasa sambungan jiwa.</strong></p>" +
        "<p>Di mana Sumatra, di situ bangsa,<br>Di mana Perca, di sana bahasa,<br>Andalasku sayang, jana-bejana,<br>Sejakkan kecil muda teruna.</p>" +
        "<p>Sampai mati berkalang tanah,<br>Lupa ke bahasa tiadakan pernah,<br>Ingat pemuda, sumsum dan darah,<br>Bahasa bangsa janganlah kalah.</p>" +
      "</div>"
  };

  // Wacana L4-B (Teks 4 TO-1 Prosus Inten — Hambatan Listrik, NTC, & Sensor RTD | No. 22–24)
  window.LATIHAN_PASSAGES["W4-LBI-L4-B"] = {
    title: "Wacana L4-B • Hambatan Listrik, NTC, & Sensor RTD",
    html:
      "<p>Hambatan listrik atau resistansi adalah ukuran seberapa besar suatu bahan menghambat aliran arus listrik. Besarnya hambatan suatu kawat konduktor dihitung dengan $R = \\rho\\dfrac{L}{A}$, dengan $R$ hambatan ($\\Omega$), $\\rho$ resistivitas bahan ($\\Omega\\cdot\\text{m}$), $L$ panjang kawat ($\\text{m}$), dan $A$ luas penampang ($\\text{m}^2$). Pada logam, kenaikan suhu menyebabkan hambatan bertambah mengikuti persamaan $R_T = R_0[1 + \\alpha(T - T_0)]$, dengan $R_0$ hambatan pada suhu acuan $T_0$ dan $\\alpha$ koefisien suhu hambatan.</p>" +
      "<p>Berdasarkan hubungan tegangan ($V$) dan arus ($I$), hambatan dibedakan menjadi linier (mengikuti Hukum Ohm $V = IR$) dan nonlinier (resistansi berubah terhadap suhu, cahaya, atau tegangan). Contoh komponen nonlinier antara lain termistor NTC (<em>Negative Temperature Coefficient</em>) dan LDR (<em>Light Dependent Resistor</em>). Pada NTC, hambatan terhadap suhu dimodelkan dengan $R_T = R_0\\exp\\left[\\beta\\left(\\dfrac{1}{T} - \\dfrac{1}{T_0}\\right)\\right]$ dengan $T, T_0$ dalam kelvin dan $\\beta > 0$ konstan. Pada LDR, hambatan berkurang ketika intensitas cahaya ($E$) bertambah sesuai $R = kE^{-\\gamma}$.</p>" +
      "<p>Aplikasi hambatan yang bersifat linier terhadap suhu banyak digunakan pada sensor suhu RTD (<em>Resistance Temperature Detector</em>) berbahan platina karena perubahan resistansinya stabil dan terukur mengikuti $R_T = R_0[1 + \\alpha(T - T_0)]$.</p>"
  };

  // Wacana L5-A (Gabungan Teks 4 & Teks 7 TO-1 Prosus Inten — Aplikasi Sensor RTD & Peleburan Alumina | No. 25–27)
  window.LATIHAN_PASSAGES["W4-LBI-L5-A"] = {
    title: "Wacana L5-A • Aplikasi Sensor RTD & Peleburan Alumina",
    html:
      '<div class="space-y-4">' +
        '<div class="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-2">' +
          '<div class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[11px] font-extrabold uppercase tracking-wider">Bagian 1 &bull; Sensor Suhu RTD &amp; Komponen Nonlinier</div>' +
          '<p class="text-slate-800 leading-relaxed">Pada sensor suhu RTD berbahan platina, hambatan berubah linier terhadap suhu sesuai $R_T = R_0[1 + \\alpha(T - T_0)]$. Dalam instalasi lapangan, hambatan kabel penghubung ($R_{\\text{kabel}}$) yang terpasang seri dengan sensor akan menjumlahkan hambatan total yang dibaca alat ukur ($R_{\\text{terukur}} = R_T + R_{\\text{kabel}}$), meskipun $R_{\\text{kabel}}$ sendiri tidak berubah terhadap suhu. Sementara itu, komponen nonlinier seperti termistor NTC ($R_T = R_0\\exp\\left[\\beta\\left(\\frac{1}{T} - \\frac{1}{T_0}\\right)\\right]$) dan sensor cahaya LDR ($R = kE^{-\\gamma}$) menunjukkan penurunan hambatan saat stimulus suhu atau intensitas cahayanya meningkat.</p>' +
        "</div>" +
        '<div class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2">' +
          '<div class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold uppercase tracking-wider">Bagian 2 &bull; Peleburan Alumina dengan Kriolit</div>' +
          '<p class="text-slate-800 leading-relaxed">Dalam industri peleburan aluminium pada suhu sekitar $1.000^\\circ\\text{C}$, kriolit cair ($\\text{Na}_3\\text{AlF}_6$) berperan sebagai pelarut alumina sekaligus melarutkan pengotor besi(III) oksida ($\\text{Fe}_2\\text{O}_3$) tanpa mengurangi kualitas aluminium. Reaksi setara antara kriolit dan besi(III) oksida berlangsung mengikuti persamaan:</p>' +
          '<p class="text-center font-semibold text-slate-900 py-1">$2\\,\\text{Na}_3\\text{AlF}_6 + \\text{Fe}_2\\text{O}_3 \\longrightarrow 2\\,\\text{FeF}_3 + 6\\,\\text{NaF} + \\text{Al}_2\\text{O}_3$</p>' +
        "</div>" +
      "</div>"
  };

  // Wacana L5-B (Teks Ganda: Teks A Puisi Muhammad Yamin & Teks B Bahasa dan Ekonomi Budaya Global | No. 28–30)
  window.LATIHAN_PASSAGES["W4-LBI-L5-B"] = {
    title: "Wacana L5-B • Teks Ganda: Bahasa, Bangsa & Ekonomi Budaya Global",
    html:
      '<div class="space-y-4">' +
        '<div class="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-2">' +
          '<div class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[11px] font-extrabold uppercase tracking-wider">Teks A &bull; Cuplikan Puisi &ldquo;Bahasa, Bangsa&rdquo; (Muhammad Yamin)</div>' +
          '<div class="italic text-slate-800 space-y-3 leading-relaxed">' +
            "<p>&ldquo;Di mana Sumatra, di situ bangsa,<br>Di mana Perca, di sana bahasa,<br>Andalasku sayang, jana-bejana,<br>Sejakkan kecil muda teruna.</p>" +
            "<p>Sampai mati berkalang tanah,<br>Lupa ke bahasa tiadakan pernah,<br>Ingat pemuda, sumsum dan darah,<br>Bahasa bangsa janganlah kalah.&rdquo;</p>" +
          "</div>" +
        "</div>" +
        '<div class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2">' +
          '<div class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold uppercase tracking-wider">Teks B &bull; Globalisasi Budaya Pop &amp; Kebijakan Ekonomi Kreatif</div>' +
          '<p class="text-slate-800 leading-relaxed">Arus globalisasi budaya pop seperti K-Pop memicu perputaran ekonomi kreatif yang masif di Indonesia. Harga sebuah album impor yang di negara asalnya sebesar $\\text{Rp}300.000{,}00$ kerap melonjak menjadi $\\text{Rp}500.000{,}00$ saat tiba di Indonesia karena lapisan pajak impor. Di sisi lain, para pengamat kebudayaan mengingatkan bahwa tingginya konsumsi produk budaya asing perlu diimbangi dengan penguatan industri kreatif berbahasa Indonesia agar generasi muda tetap bangga pada bahasa bangsanya tanpa menutup diri dari pergaulan global.</p>' +
        "</div>" +
      "</div>"
  };

  /* ==========================================================================
     BANK SOAL W4_LBI — 30 BUTIR LENGKAP (6 SOAL x 5 LEVEL)
  ========================================================================== */
  window.LATIHAN_BANK["W4_LBI"] = {
    week_id: "W4",
    subtes: "LBI",
    subtes_name: "Literasi Bahasa Indonesia",
    levels: {
      /* ======================================================================
         LEVEL 1 — FONDASI PEMAHAMAN EKSPLISIT (No. 1 s.d. No. 6)
      ====================================================================== */
      1: [
        // No. 1 -> W4-LBI-L1-01 (shuffle: false sesuai spesifikasi)
        {
          item_id: "W4-LBI-L1-01",
          level: 1,
          topik: "Informasi Eksplisit",
          subtopik: "Ketepatan Detail Teks Sains",
          format: "PG_5",
          t_min: 10,
          t_soft: 45,
          shuffle: false,
          passage_id: "W4-LBI-L1-A",
          source_label: "TO-1 Prosus Inten (LBI No. 5)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berdasarkan sifat spesifik enzim yang dijelaskan pada Wacana L1-A, suatu jenis enzim hanya dapat bekerja untuk berapa macam substrat?</p>",
              options: [
                { id: "OPT_A", html: "1 macam" },
                { id: "OPT_B", html: "2 macam" },
                { id: "OPT_C", html: "3 macam" },
                { id: "OPT_D", html: "5 macam" },
                { id: "OPT_E", html: "Lebih dari 5 macam" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari kalimat pertama paragraf kedua: <em>&ldquo;Setiap enzim bersifat spesifik, artinya hanya dapat bekerja pada <span class="text-red-600 font-bold">satu jenis substrat</span>.&rdquo;</em></li>' +
                  '<li>Jadi jawabannya langsung tertera eksplisit di teks, yaitu <span class="text-red-600 font-bold">1 macam (Opsi A)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 2 -> W4-LBI-L1-02
        {
          item_id: "W4-LBI-L1-02",
          level: 1,
          topik: "Informasi Eksplisit",
          subtopik: "Pengaruh Kondisi Ekstrem",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W4-LBI-L1-A",
          source_label: "TO-1 Prosus Inten (LBI No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kerja enzim dipengaruhi oleh suhu lingkungan. Apabila suhu terlalu tinggi <strong>ATAU</strong> suhu terlalu rendah, secara berurutan enzim akan mengalami ...</p>",
              options: [
                { id: "OPT_A", html: "sisi aktif terisi penuh ATAU mengalami titik jenuh." },
                { id: "OPT_B", html: "denaturasi ATAU inaktif." },
                { id: "OPT_C", html: "inaktif ATAU sisi aktif enzim tidak dapat berikatan dengan substrat." },
                { id: "OPT_D", html: "denaturasi ATAU koagulasi (penggumpalan)." },
                { id: "OPT_E", html: "inaktif ATAU koagulasi (penggumpalan)." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Periksa paragraf ketiga secara berurutan: suhu terlalu tinggi $\\rightarrow$ enzim mengalami <span class="text-red-600 font-bold">denaturasi</span> (rusak permanen); suhu terlalu rendah $\\rightarrow$ enzim menjadi tidak aktif (<span class="text-red-600 font-bold">inaktif</span>).</li>' +
                  '<li>Pasangan yang tepat dan sesuai urutan adalah <span class="text-red-600 font-bold">denaturasi ATAU inaktif</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 3 -> W4-LBI-L1-03
        {
          item_id: "W4-LBI-L1-03",
          level: 1,
          topik: "Pemahaman Istilah Teks",
          subtopik: "Identifikasi Konsep",
          format: "PG_5",
          t_min: 10,
          t_soft: 45,
          shuffle: true,
          passage_id: "W4-LBI-L1-A",
          source_label: "TO-1 Prosus Inten (LBI No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kompleks enzim-substrat yang dijelaskan pada Wacana L1-A terbentuk karena substrat menempel pada satu daerah khusus pada enzim yang disebut ...</p>",
              options: [
                { id: "OPT_A", html: "<em>oxidase site</em>" },
                { id: "OPT_B", html: "<em>reductase site</em>" },
                { id: "OPT_C", html: "<em>allosteric site</em>" },
                { id: "OPT_D", html: "<em>passive site</em>" },
                { id: "OPT_E", html: "<em>active site</em>" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Baca kalimat kedua paragraf pertama: <em>&ldquo;Enzim bekerja dengan cara menempel pada substrat di bagian yang disebut <span class="text-red-600 font-bold">sisi aktif (active site)</span>, membentuk kompleks enzim-substrat...&rdquo;</em></li>' +
                  '<li>Jadi nama daerah khusus tersebut adalah <span class="text-red-600 font-bold">active site</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 4 -> W4-LBI-L1-04
        {
          item_id: "W4-LBI-L1-04",
          level: 1,
          topik: "Informasi Eksplisit",
          subtopik: "Identifikasi Faktor Pembentuk",
          format: "PG_5",
          t_min: 10,
          t_soft: 45,
          shuffle: true,
          passage_id: "W4-LBI-L1-B",
          source_label: "TO-1 Prosus Inten (LBI No. 28)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berdasarkan Wacana L1-B, hal yang termasuk faktor hidrometeorologi yang berperan besar dalam pembentukan badai adalah ...</p>",
              options: [
                { id: "OPT_A", html: "proses kondensasi uap air yang menghasilkan energi panas" },
                { id: "OPT_B", html: "kelembapan udara dan perubahan suhu di atmosfer" },
                { id: "OPT_C", html: "teknologi pemantauan cuaca, seperti satelit dan radar" },
                { id: "OPT_D", html: "angin kencang, kilat, dan hujan lebat" },
                { id: "OPT_E", html: "ketidakseimbangan tekanan udara di atmosfer" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Langsung bidik kalimat pertama paragraf kedua: <em>&ldquo;Faktor hidrometeorologi, seperti <span class="text-red-600 font-bold">kelembapan udara dan perubahan suhu di atmosfer</span>, berperan besar dalam pembentukan badai.&rdquo;</em></li>' +
                  '<li>Jawaban yang tepat adalah <span class="text-red-600 font-bold">kelembapan udara dan perubahan suhu di atmosfer</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 5 -> W4-LBI-L1-05
        {
          item_id: "W4-LBI-L1-05",
          level: 1,
          topik: "Pemahaman Hubungan Sebab-Akibat",
          subtopik: "Pengaruh Perubahan Iklim",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W4-LBI-L1-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBI Teks 8)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Mengapa perubahan iklim global dapat memperbesar potensi terjadinya badai yang lebih sering dan dahsyat menurut Wacana L1-B?</p>",
              options: [
                { id: "OPT_A", html: "Karena perubahan iklim mematikan fungsi satelit dan radar pemantau cuaca." },
                { id: "OPT_B", html: "Karena perubahan iklim meningkatkan suhu permukaan air laut yang menjadi sumber energi penggerak badai." },
                { id: "OPT_C", html: "Karena perubahan iklim menghentikan seluruh proses kondensasi uap air di atmosfer." },
                { id: "OPT_D", html: "Karena perubahan iklim menurunkan kecepatan angin hingga di bawah $250\\text{ km/jam}$." },
                { id: "OPT_E", html: "Karena perubahan iklim membuat wilayah pesisir tidak dapat dikelola secara bijak." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Sambungkan kalimat kedua P1 (suhu permukaan air laut yang tinggi = sumber energi penggerak badai) dengan kalimat terakhir P2: <em>&ldquo;perubahan iklim global <span class="text-red-600 font-bold">meningkatkan suhu permukaan laut</span> sehingga memperbesar potensi badai...&rdquo;</em></li>' +
                  '<li>Jadi jawaban yang persis sesuai adalah <span class="text-red-600 font-bold">Karena perubahan iklim meningkatkan suhu permukaan air laut yang menjadi sumber energi penggerak badai</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 6 -> W4-LBI-L1-06
        {
          item_id: "W4-LBI-L1-06",
          level: 1,
          topik: "Informasi Eksplisit",
          subtopik: "Klasifikasi Tindakan Mitigasi",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W4-LBI-L1-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBI No. 29)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berikut ini merupakan langkah konkret mitigasi dan adaptasi untuk mengurangi dampak badai yang disebutkan pada paragraf ketiga Wacana L1-B, <strong>KECUALI</strong> ...</p>",
              options: [
                { id: "OPT_A", html: "memanfaatkan satelit dan radar untuk mendeteksi potensi badai sejak dini" },
                { id: "OPT_B", html: "memberikan edukasi kepada masyarakat mengenai tanda-tanda awal badai" },
                { id: "OPT_C", html: "membangun infrastruktur yang dirancang tahan terhadap terpaan badai" },
                { id: "OPT_D", html: "melakukan pengelolaan wilayah pesisir secara bijak" },
                { id: "OPT_E", html: "menurunkan suhu permukaan air laut secara buatan dengan bahan kimia" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek satu per satu isi paragraf ketiga: satelit dan radar, edukasi tanda-tanda awal badai, infrastruktur tahan badai, serta pengelolaan wilayah pesisir secara bijak semuanya disebut secara eksplisit.</li>" +
                  '<li>Langkah <span class="text-red-600 font-bold">menurunkan suhu permukaan air laut secara buatan dengan bahan kimia</span> tidak pernah disebutkan di bacaan.</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 2 — PENGUATAN ANALISIS INFORMASI & VERIFIKASI FAKTA (No. 7 s.d. No. 12)
      ====================================================================== */
      2: [
        // No. 7 -> W4-LBI-L2-01
        {
          item_id: "W4-LBI-L2-01",
          level: 2,
          topik: "Literasi Ekonomi Teks",
          subtopik: "Faktor Permintaan Konsumen",
          format: "PG_5",
          t_min: 10,
          t_soft: 55,
          shuffle: true,
          passage_id: "W4-LBI-L2-A",
          source_label: "TO-1 Prosus Inten (LBI No. 8)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berdasarkan paragraf pertama Wacana L2-A, faktor ekonomi utama yang memengaruhi tingginya permintaan <em>merchandise</em> K-Pop adalah ...</p>",
              options: [
                { id: "OPT_A", html: "harga produk itu sendiri" },
                { id: "OPT_B", html: "harga produk pengganti" },
                { id: "OPT_C", html: "pendapatan konsumen" },
                { id: "OPT_D", html: "ekspektasi harga masa depan" },
                { id: "OPT_E", html: "tren atau selera konsumen" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lihat kata kunci di paragraf pertama: <span class="text-red-600 font-bold">&ldquo;kegandrungan akan musik K-Pop&rdquo;</span>, &ldquo;idola yang mereka senangi&rdquo;, dan &ldquo;globalisasi budaya&rdquo;.</li>' +
                  '<li>Dalam ilmu ekonomi, kegemaran atau kegandrungan pembeli terhadap suatu fenomena termasuk faktor <span class="text-red-600 font-bold">tren atau selera konsumen</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 8 -> W4-LBI-L2-02
        {
          item_id: "W4-LBI-L2-02",
          level: 2,
          topik: "Informasi Eksplisit",
          subtopik: "Dampak pada Peluang Usaha",
          format: "PG_5",
          t_min: 10,
          t_soft: 55,
          shuffle: true,
          passage_id: "W4-LBI-L2-A",
          source_label: "TO-1 Prosus Inten (LBI No. 9, QC Diselaraskan)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Fakta eksplisit pada paragraf pertama Wacana L2-A yang menunjukkan dampak kegandrungan musik K-Pop terhadap terbukanya peluang usaha lintas sektor adalah ...</p>",
              options: [
                { id: "OPT_A", html: "banyak pihak memanfaatkannya sebagai peluang bisnis besar di bidang fesyen, kecantikan, maupun industri kreatif" },
                { id: "OPT_B", html: "seluruh penggemar K-Pop hanya berasal dari kalangan pekerja profesional berpenghasilan tinggi" },
                { id: "OPT_C", html: "agensi musik di Korea melarang pelaku usaha lokal membuat ide kreatif suvenir" },
                { id: "OPT_D", html: "penggemar cenderung menghemat uang dan menunda pembelian album resmi dari Korea" },
                { id: "OPT_E", html: "kualitas barang tidak terlalu diperhatikan asalkan harga suvenir sangat murah" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Periksa kalimat terakhir paragraf pertama: kegandrungan musik K-Pop mendorong <span class="text-red-600 font-bold">banyak pihak menjadikannya peluang bisnis besar di bidang fesyen, kecantikan, maupun industri kreatif</span>.</li>' +
                  "<li>Keempat pernyataan lainnya seluruhnya bertolak belakang dengan isi teks.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 9 -> W4-LBI-L2-03
        {
          item_id: "W4-LBI-L2-03",
          level: 2,
          topik: "Inferensi Teks",
          subtopik: "Strategi Keberlanjutan Usaha",
          format: "PG_5",
          t_min: 10,
          t_soft: 60,
          shuffle: true,
          passage_id: "W4-LBI-L2-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBI Teks 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berdasarkan paragraf ketiga Wacana L2-A, strategi paling efektif bagi pemilik toko <em>merchandise</em> K-Pop agar memperoleh promosi gratis dari mulut ke mulut (<em>word of mouth</em>) adalah ...</p>",
              options: [
                { id: "OPT_A", html: "menjual barang tiruan dengan harga jauh di bawah standar pasar" },
                { id: "OPT_B", html: "membatasi pembeli hanya dari kalangan pelajar sekolah menengah" },
                { id: "OPT_C", html: "menghadirkan produk berkualitas sebanding dengan harga serta memberikan pelayanan yang memuaskan" },
                { id: "OPT_D", html: "menunggu tren musik K-Pop mereda sebelum membuka toko daring" },
                { id: "OPT_E", html: "mengganti seluruh jenis produk setiap minggu tanpa melihat permintaan pelanggan" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek dua kalimat penutup P3: hadirkan <span class="text-red-600 font-bold">barang berkualitas baik</span> agar dipercaya pelanggan, dan jika <span class="text-red-600 font-bold">puas dengan pelayanan</span>, mereka akan merekomendasikan toko ke komunitas <em>fanbase</em>-nya (promosi gratis!).</li>' +
                  '<li>Jadi strategi paling tepat adalah <span class="text-red-600 font-bold">menghadirkan produk berkualitas sebanding dengan harga serta memberikan pelayanan yang memuaskan</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 10 -> W4-LBI-L2-04
        {
          item_id: "W4-LBI-L2-04",
          level: 2,
          topik: "Informasi Eksplisit",
          subtopik: "Identifikasi Sifat Material",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W4-LBI-L2-B",
          source_label: "TO-1 Prosus Inten (LBI No. 25)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berdasarkan Wacana L2-B, pernyataan yang benar mengenai sifat logam aluminium adalah ...</p>",
              options: [
                { id: "OPT_A", html: "tidak dapat bereaksi dengan larutan asam kuat seperti $\\text{HCl}$" },
                { id: "OPT_B", html: "tidak dapat bereaksi dengan larutan basa kuat seperti $\\text{NaOH}$" },
                { id: "OPT_C", html: "memiliki nomor atom 11 dalam sistem periodik unsur" },
                { id: "OPT_D", html: "dapat menghantarkan panas dan listrik dengan baik" },
                { id: "OPT_E", html: "hanya stabil pada kondisi pH ekstrem di bawah 2" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek paragraf pertama: aluminium bersifat amfoter (bereaksi dengan asam maupun basa kuat), bernomor atom $13$ (bukan $11$), dan stabil pada pH $4$–$8$ (bukan di bawah $2$).</li>" +
                  '<li>Kalimat terakhir P1 jelas menyebut aluminium <span class="text-red-600 font-bold">merupakan konduktor (dapat menghantarkan) panas dan listrik dengan baik</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 11 -> W4-LBI-L2-05
        {
          item_id: "W4-LBI-L2-05",
          level: 2,
          topik: "Informasi Eksplisit",
          subtopik: "Pengecualian Fakta Teks",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W4-LBI-L2-B",
          source_label: "TO-1 Prosus Inten (LBI No. 27)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Di bawah ini yang <strong>BUKAN</strong> merupakan keunggulan penggunaan aluminium dalam industri menurut Wacana L2-B adalah ...</p>",
              options: [
                { id: "OPT_A", html: "berbobot ringan namun tetap kokoh" },
                { id: "OPT_B", html: "sukar berkarat karena memiliki lapisan oksida pelindung" },
                { id: "OPT_C", html: "merupakan konduktor panas yang baik" },
                { id: "OPT_D", html: "sukar ditempa maupun dicetak" },
                { id: "OPT_E", html: "bersifat ramah lingkungan dan dapat didaur ulang" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lihat paragraf pertama: aluminium murni justru punya kemampuan pengolahan baik, yaitu <span class="text-red-600 font-bold">mudah ditempa, digulung, dan dicetak</span>.</li>' +
                  '<li>Jadi pernyataan <span class="text-red-600 font-bold">&ldquo;sukar ditempa maupun dicetak&rdquo;</span> jelas bertentangan dengan bacaan.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 12 -> W4-LBI-L2-06 (PGK_TABEL 4 Baris Benar/Salah)
        {
          item_id: "W4-LBI-L2-06",
          level: 2,
          topik: "Verifikasi Informasi",
          subtopik: "Evaluasi Pernyataan Teks Sains",
          format: "PGK_TABEL",
          t_min: 14,
          t_soft: 80,
          shuffle: true,
          passage_id: "W4-LBI-L2-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBI Teks 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Tentukan apakah setiap pernyataan mengenai aluminium berikut <strong>BENAR</strong> atau <strong>SALAH</strong> berdasarkan Wacana L2-B!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Lapisan tipis $\\text{Al}_2\\text{O}_3$ yang terbentuk di udara bebas membantu melindungi aluminium dari korosi lanjutan."
                },
                {
                  id: "R2",
                  html: "Kriolit berfungsi menaikkan titik lebur alumina agar kualitas aluminium meningkat."
                },
                {
                  id: "R3",
                  html: "Biaya produksi aluminium relatif lebih tinggi dibandingkan beberapa jenis logam lainnya."
                },
                {
                  id: "R4",
                  html: "Untuk aplikasi tertentu yang menuntut kekuatan setara baja, aluminium perlu dicampur dengan elemen lain."
                }
              ],
              ansB64: _e("1B-2S-3B-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> Sesuai P1 tentang lapisan pelindung oksida $\\text{Al}_2\\text{O}_3$ yang tahan karat.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Salah</span>):</strong> Terbalik dengan P2! Kriolit justru <span class="text-red-600 font-bold">menurunkan titik lebur alumina</span>, bukan menaikkannya.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> Sesuai P3 (tantangan utama adalah biaya produksi yang relatif tinggi).</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Sesuai kalimat akhir P3 tentang pembuatan paduan dengan elemen lain.</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 3 — STANDAR MENENGAH UTBK / ANALISIS SOSIAL-SEJARAH (No. 13 s.d. No. 18)
      ====================================================================== */
      3: [
        // No. 13 -> W4-LBI-L3-01
        {
          item_id: "W4-LBI-L3-01",
          level: 3,
          topik: "Inferensi Historis",
          subtopik: "Dampak Tidak Disadari (Unintended Consequence)",
          format: "PG_5",
          t_min: 12,
          t_soft: 70,
          shuffle: true,
          passage_id: "W4-LBI-L3-A",
          source_label: "TO-1 Prosus Inten (LBI No. 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berdasarkan paragraf pertama Wacana L3-A, dampak yang tidak disadari (<em>unintended consequence</em>) dari penerapan sekolah-sekolah Belanda (Politik Etis) bagi pemerintah kolonial adalah ...</p>",
              options: [
                { id: "OPT_A", html: "terjadinya kemenangan militer Kekaisaran Jepang atas Rusia pada tahun 1905 yang melemahkan mental tentara Belanda." },
                { id: "OPT_B", html: "meningkatnya jumlah perlawanan fisik dan perang kedaerahan yang berhasil menembus pertahanan militer Belanda." },
                { id: "OPT_C", html: "masuknya paham-paham radikal dari luar negeri yang disebarkan secara sengaja oleh para pengajar berkebangsaan Belanda." },
                { id: "OPT_D", html: "lahirnya golongan terpelajar bumiputra yang menyadari identitas kebangsaannya sehingga mengubah bentuk perlawanan menjadi organisasi modern." },
                { id: "OPT_E", html: "terbentuknya berbagai organisasi perjuangan yang dibiayai dan diatur sepenuhnya oleh pemerintah kolonial sebagai bentuk balas budi." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Bidik kata penanda kejutan <span class="text-red-600 font-bold">&ldquo;justru&rdquo;</span> pada kalimat kedua P1: sekolah Belanda awalnya ditujukan membalas budi, <em>justru</em> <span class="text-red-600 font-bold">melahirkan kaum terpelajar yang sadar kebangsaan</span> hingga memunculkan organisasi perjuangan modern.</li>' +
                  "<li>Perlawanan fisik kedaerahan salah (berubah menjadi gerakan modern), sedangkan klaim pengajar Belanda menyebar paham radikal atau membiayai organisasi mengarang di luar teks.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 14 -> W4-LBI-L3-02
        {
          item_id: "W4-LBI-L3-02",
          level: 3,
          topik: "Penarikan Simpulan",
          subtopik: "Dinamika Strategi Pergerakan",
          format: "PG_5",
          t_min: 12,
          t_soft: 70,
          shuffle: true,
          passage_id: "W4-LBI-L3-A",
          source_label: "TO-1 Prosus Inten (LBI No. 2)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kesimpulan paling logis mengenai dinamika strategi pergerakan nasional pada era 1920-an hingga 1930-an berdasarkan paragraf kedua Wacana L3-A adalah ...</p>",
              options: [
                { id: "OPT_A", html: "strategi perjuangan beralih dari kooperatif menjadi perlawanan senjata karena <em>Volksraad</em> terbukti gagal memberikan kemerdekaan." },
                { id: "OPT_B", html: "tekanan dan aturan represif dari pemerintah kolonial memaksa para tokoh pergerakan bersikap pragmatis/realistis dengan memilih jalur kooperatif demi kelangsungan perjuangan." },
                { id: "OPT_C", html: "seluruh organisasi pergerakan memilih untuk membubarkan diri secara sukarela setelah pemberontakan bersenjata pada tahun 1926 ditumpas." },
                { id: "OPT_D", html: "PNI merupakan satu-satunya organisasi yang berhasil mempertahankan sikap nonkooperatif tanpa hambatan hingga datangnya militer Jepang." },
                { id: "OPT_E", html: "para tokoh pergerakan memilih jalur kooperatif karena kekuatan militer pejuang saat itu sudah melampaui kekuatan militer kolonial Belanda." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ikuti alur sebab-akibat P2: <span class="text-red-600 font-bold">tekanan keras &amp; larangan berkumpul dari Belanda</span> $\\rightarrow$ banyak tokoh beralih dari nonkooperatif ke <span class="text-red-600 font-bold">kooperatif lewat <em>Volksraad</em> sebagai langkah realistis</span> karena kekuatan belum sebanding.</li>' +
                  "<li>Pengecoh lain membalik arah perubahan atau membalik perbandingan kekuatan militer.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 15 -> W4-LBI-L3-03
        {
          item_id: "W4-LBI-L3-03",
          level: 3,
          topik: "Pemaknaan Frasa Kontekstual",
          subtopik: "Proklamasi Kemerdekaan",
          format: "PG_5",
          t_min: 12,
          t_soft: 70,
          shuffle: true,
          passage_id: "W4-LBI-L3-A",
          source_label: "TO-1 Prosus Inten (LBI No. 3, QC Batang Soal)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berdasarkan paragraf ketiga Wacana L3-A, makna frasa <strong>&ldquo;aksi sepihak bangsa Indonesia dalam memanfaatkan situasi dunia yang sedang bimbang&rdquo;</strong> pada kalimat terakhir adalah ...</p>",
              options: [
                { id: "OPT_A", html: "kemerdekaan Indonesia secara diam-diam disahkan dan diberikan oleh pemerintah militer Jepang sebelum mereka menyerah kepada Sekutu." },
                { id: "OPT_B", html: "Proklamasi kemerdekaan diraih dan dideklarasikan secara mandiri oleh bangsa Indonesia dengan memanfaatkan momentum kekosongan kekuasaan (<em>vacuum of power</em>)." },
                { id: "OPT_C", html: "Golongan Muda secara sepihak menyingkirkan peran Golongan Tua dalam seluruh proses perumusan kemerdekaan pasca-Peristiwa Rengasdengklok." },
                { id: "OPT_D", html: "bangsa Indonesia secara sepihak membatalkan kerja sama militer dengan Sekutu yang sedang dalam perjalanan menuju Nusantara." },
                { id: "OPT_E", html: "Jepang secara sengaja melatih pemuda militer Indonesia agar mereka bisa memproklamasikan kemerdekaan untuk melawan Sekutu." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Pahami konteks dua kalimat penutup P3: Jepang kalah pada Agustus 1945 $\\rightarrow$ terjadi kekosongan kekuasaan, lalu Proklamasi 17 Agustus 1945 terwujud sebagai aksi sepihak bangsa Indonesia (bukan pemberian Jepang maupun izin Sekutu).</li>" +
                  '<li>Makna paling presisi adalah <span class="text-red-600 font-bold">Proklamasi kemerdekaan diraih dan dideklarasikan secara mandiri oleh bangsa Indonesia dengan memanfaatkan momentum kekosongan kekuasaan (<em>vacuum of power</em>)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 16 -> W4-LBI-L3-04
        {
          item_id: "W4-LBI-L3-04",
          level: 3,
          topik: "Informasi Eksplisit",
          subtopik: "Rekomendasi Solusi Sosial",
          format: "PG_5",
          t_min: 12,
          t_soft: 55,
          shuffle: true,
          passage_id: "W4-LBI-L3-B",
          source_label: "TO-1 Prosus Inten (LBI No. 21)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berdasarkan saran para pakar pada paragraf ketiga Wacana L3-B, salah satu langkah preventif yang bersifat komprehensif untuk menekan angka perceraian adalah ...</p>",
              options: [
                { id: "OPT_A", html: "melarang perempuan untuk bekerja di sektor publik" },
                { id: "OPT_B", html: "memperketat syarat administrasi pernikahan bagi pasangan muda" },
                { id: "OPT_C", html: "memperluas program bimbingan perkawinan hingga fase pascapernikahan" },
                { id: "OPT_D", html: "meningkatkan batas minimal usia menikah menjadi 25 tahun" },
                { id: "OPT_E", html: "memberikan sanksi pidana bagi pasangan yang bercerai" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Baca kalimat penutup paragraf ketiga: pendekatan komprehensif meliputi <span class="text-red-600 font-bold">memperluas program bimbingan perkawinan hingga fase pascapernikahan</span>, sistem perlindungan sosial, dan penegakan kewajiban nafkah.</li>' +
                  '<li>Jawaban yang persis sesuai teks adalah <span class="text-red-600 font-bold">memperluas program bimbingan perkawinan hingga fase pascapernikahan</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 17 -> W4-LBI-L3-05
        {
          item_id: "W4-LBI-L3-05",
          level: 3,
          topik: "Analisis Perubahan Sosial",
          subtopik: "Interpretasi Data",
          format: "PG_5",
          t_min: 12,
          t_soft: 60,
          shuffle: true,
          passage_id: "W4-LBI-L3-B",
          source_label: "TO-1 Prosus Inten (LBI No. 22)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Fakta bahwa $79\\%$ kasus perceraian diajukan melalui cerai gugat oleh pihak istri menunjukkan adanya perubahan sosial dalam hal ...</p>",
              options: [
                { id: "OPT_A", html: "penurunan angka kekerasan dalam rumah tangga di Indonesia" },
                { id: "OPT_B", html: "penurunan kesadaran hukum di kalangan laki-laki" },
                { id: "OPT_C", html: "peningkatan otonomi, kemandirian, dan keberanian perempuan dalam mengambil keputusan hukum" },
                { id: "OPT_D", html: "peningkatan jumlah pernikahan di usia muda secara nasional" },
                { id: "OPT_E", html: "hilangnya kewajiban nafkah dalam aturan hukum keluarga" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Gabungkan bukti P1 (<span class="text-red-600 font-bold">perempuan semakin berani mengambil langkah hukum</span>) dan P3 (<span class="text-red-600 font-bold">meningkatnya kesadaran hukum dan otonomi perempuan</span> serta kemandirian finansial).</li>' +
                  '<li>Jadi perubahan sosial yang tercermin adalah <span class="text-red-600 font-bold">peningkatan otonomi, kemandirian, dan keberanian perempuan dalam mengambil keputusan hukum</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 18 -> W4-LBI-L3-06
        {
          item_id: "W4-LBI-L3-06",
          level: 3,
          topik: "Evaluasi Perspektif Sosial",
          subtopik: "Kajian Diskriminasi Gender",
          format: "PG_5",
          t_min: 12,
          t_soft: 70,
          shuffle: true,
          passage_id: "W4-LBI-L3-B",
          source_label: "TO-1 Prosus Inten (LBI No. 23)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Para pakar menekankan bahwa upaya menekan angka perceraian tidak boleh memaksa perempuan bertahan dalam situasi KDRT. Pernyataan tersebut relevan dengan kajian perlindungan hak dan kesetaraan gender karena menunjukkan bahwa ...</p>",
              options: [
                { id: "OPT_A", html: "KDRT adalah masalah pribadi yang tidak perlu diintervensi negara." },
                { id: "OPT_B", html: "perlindungan hukum bagi korban kekerasan sama sekali tidak memiliki manfaat." },
                { id: "OPT_C", html: "perempuan cenderung melebih-lebihkan konflik rumah tangga yang dialami." },
                { id: "OPT_D", html: "perceraian merupakan satu-satunya solusi bagi semua perselisihan keluarga tanpa bimbingan." },
                { id: "OPT_E", html: "kekerasan berbasis gender kerap dinormalisasi oleh ketimpangan kuasa, sehingga hak dan keselamatan korban untuk keluar dari situasi berbahaya harus tetap dijamin." }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pahami alasan pakar melarang pemaksaan bertahan di situasi KDRT: <span class="text-red-600 font-bold">keselamatan dan hak korban dari kekerasan</span> harus lebih diutamakan daripada sekadar menekan angka statistik perceraian.</li>' +
                  '<li>Keempat opsi lain keliru atau menyudutkan korban; hanya pernyataan tentang <span class="text-red-600 font-bold">menjamin hak dan keselamatan korban untuk keluar dari situasi berbahaya</span> yang sejalan dengan prinsip perlindungan hak korban.</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 4 — PENALARAN TINGGI: SASTRA PUISI & LITERASI SAINS (No. 19 s.d. No. 24)
      ====================================================================== */
      4: [
        // No. 19 -> W4-LBI-L4-01
        {
          item_id: "W4-LBI-L4-01",
          level: 4,
          topik: "Apresiasi Sastra",
          subtopik: "Makna Simbolik Larik Puisi",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W4-LBI-L4-A",
          source_label: "TO-1 Prosus Inten (LBI No. 15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Makna hubungan antara frasa <strong>&ldquo;Dalam bahasa sambungan jiwa&rdquo;</strong> (bait ke-4) dan keseluruhan isi puisi <em>Bahasa, Bangsa</em> pada Wacana L4-A adalah ...</p>",
              options: [
                { id: "OPT_A", html: "bahasa merupakan alat komunikasi teknis yang hanya berfungsi menyampaikan informasi semata." },
                { id: "OPT_B", html: "bahasa menjadi sarana yang menjaga kesinambungan identitas, perasaan, dan kehidupan suatu bangsa lintas generasi." },
                { id: "OPT_C", html: "bahasa hanya memiliki nilai jika digunakan dalam upacara adat di tanah kelahiran." },
                { id: "OPT_D", html: "bahasa merupakan simbol kebudayaan yang mudah digantikan bahasa lain tanpa mengubah jati diri bangsa." },
                { id: "OPT_E", html: "bahasa membuktikan bahwa setiap daerah memiliki budaya yang tidak mungkin dipersatukan." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Lihat alur puisi dari bait 1 hingga bait 6: bahasa mengiringi manusia dari buaian ibu, menyatukan perasaan suka-duka (<em>sambungan jiwa</em>), hingga menjadi jati diri bangsa sampai akhir hayat.</li>" +
                  '<li>Jadi &ldquo;sambungan jiwa&rdquo; melambangkan peran bahasa sebagai <span class="text-red-600 font-bold">sarana yang menjaga kesinambungan identitas, perasaan, dan kehidupan suatu bangsa lintas generasi</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 20 -> W4-LBI-L4-02
        {
          item_id: "W4-LBI-L4-02",
          level: 4,
          topik: "Analisis Struktur Puisi",
          subtopik: "Tujuan Perkembangan Gagasan",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W4-LBI-L4-A",
          source_label: "TO-1 Prosus Inten (LBI No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berdasarkan perkembangan gagasan antarbait pada Wacana L4-A, tujuan utama penyair menyusun urutan peristiwa mulai dari masa kanak-kanak (<em>&ldquo;Selagi kecil&rdquo;</em>) hingga akhir hayat (<em>&ldquo;Sampai mati berkalang tanah&rdquo;</em>) adalah untuk menunjukkan bahwa ...</p>",
              options: [
                { id: "OPT_A", html: "pemerolehan bahasa terjadi secara otomatis sehingga tidak memerlukan usaha menjaga kelestariannya." },
                { id: "OPT_B", html: "hubungan emosional seseorang dengan bahasanya tumbuh melalui pengalaman hidup yang terus berlanjut hingga menyatu sebagai jati diri." },
                { id: "OPT_C", html: "perkembangan karakter manusia sepenuhnya hanya dipengaruhi oleh nyanyian ibu di masa kecil." },
                { id: "OPT_D", html: "bahasa daerah di Sumatra lebih tinggi kedudukannya daripada bahasa persatuan lainnya." },
                { id: "OPT_E", html: "seseorang hanya dapat mencintai bangsanya apabila tidak pernah merantau dari tanah kelahirannya." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Rentang waktu dari buaian ibu $\\rightarrow$ tumbuh besar $\\rightarrow$ pemuda $\\rightarrow$ sampai mati berkalang tanah menunjukkan <span class="text-red-600 font-bold">ikatan batin yang tumbuh sepanjang hayat</span>.</li>' +
                  '<li>Artinya bahasa bukan sekadar hafalan, melainkan <span class="text-red-600 font-bold">tumbuh melalui pengalaman hidup yang terus berlanjut hingga menyatu sebagai jati diri</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 21 -> W4-LBI-L4-03
        {
          item_id: "W4-LBI-L4-03",
          level: 4,
          topik: "Apresiasi Sastra",
          subtopik: "Majas & Fungsi Larik Kunci",
          format: "PG_5",
          t_min: 12,
          t_soft: 70,
          shuffle: true,
          passage_id: "W4-LBI-L4-A",
          source_label: "TO-1 Prosus Inten (LBI No. 17 & No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Penggunaan ungkapan <strong>&ldquo;bahasa sambungan jiwa&rdquo;</strong> pada bait keempat paling tepat dikategorikan sebagai majas ...</p>",
              options: [
                { id: "OPT_A", html: "metafora, karena bahasa disamakan secara langsung dengan penyambung kehidupan/jiwa manusia tanpa kata pembanding." },
                { id: "OPT_B", html: "personifikasi, karena bahasa digambarkan memiliki tubuh yang mampu berjalan dan berbicara." },
                { id: "OPT_C", html: "simile, karena hubungan bahasa dan jiwa dinyatakan menggunakan kata pembanding eksplisit <em>bagaikan</em>." },
                { id: "OPT_D", html: "metonimia, karena menyebut merek tertentu untuk menggantikan nama bangsa." },
                { id: "OPT_E", html: "paradoks, karena dua pernyataan di dalam larik tersebut saling bertentangan secara logika." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek ciri majas perbandingan: tidak ada kata pembanding <em>seperti / bagai / laksana</em> (bukan simile), melainkan langsung menyamakan <em>bahasa = sambungan jiwa</em>.</li>" +
                  '<li>Perbandingan langsung tanpa kata pembanding disebut <span class="text-red-600 font-bold">majas metafora</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 22 -> W4-LBI-L4-04
        {
          item_id: "W4-LBI-L4-04",
          level: 4,
          topik: "Literasi Sains",
          subtopik: "Penalaran Parameter Persamaan",
          format: "PG_5",
          t_min: 12,
          t_soft: 70,
          shuffle: true,
          passage_id: "W4-LBI-L4-B",
          source_label: "TO-1 Prosus Inten (LBI No. 11)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Seorang peneliti ingin memilih kawat penghantar listrik yang memiliki hambatan awal kecil sekaligus hambatannya tetap kecil meskipun suhu lingkungan meningkat. Berdasarkan persamaan pada Wacana L4-B, karakteristik bahan yang paling tepat dipilih adalah ...</p>",
              options: [
                { id: "OPT_A", html: "resistivitas ($\\rho$) tinggi dan koefisien suhu ($\\alpha$) besar" },
                { id: "OPT_B", html: "resistivitas ($\\rho$) rendah dan koefisien suhu ($\\alpha$) besar" },
                { id: "OPT_C", html: "resistivitas ($\\rho$) tinggi dan koefisien suhu ($\\alpha$) kecil" },
                { id: "OPT_D", html: "resistivitas ($\\rho$) rendah dan koefisien suhu ($\\alpha$) kecil" },
                { id: "OPT_E", html: "resistivitas ($\\rho$) dan koefisien suhu ($\\alpha$) tidak memengaruhi hambatan" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Agar hambatan awal $R = \\rho\\frac{L}{A}$ kecil $\\rightarrow$ butuh <span class="text-red-600 font-bold">resistivitas ($\\rho$) rendah</span>.</li>' +
                  '<li>Agar kenaikan hambatan akibat suhu $R_T = R_0[1 + \\alpha(T - T_0)]$ tetap kecil saat $T$ naik $\\rightarrow$ butuh <span class="text-red-600 font-bold">koefisien suhu ($\\alpha$) kecil</span>.</li>' +
                  '<li>Gabungan keduanya adalah <span class="text-red-600 font-bold">resistivitas ($\\rho$) rendah dan koefisien suhu ($\\alpha$) kecil</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 23 -> W4-LBI-L4-05
        {
          item_id: "W4-LBI-L4-05",
          level: 4,
          topik: "Literasi Sains",
          subtopik: "Analisis Model Nonlinier NTC",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W4-LBI-L4-B",
          source_label: "TO-1 Prosus Inten (LBI No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah termistor NTC memiliki hambatan $R_0 = 1.000\\;\\Omega$ pada suhu $T_0 = 300\\text{ K}$. Ketika suhu dinaikkan menjadi $T = 330\\text{ K}$, perubahan hambatan yang terjadi berdasarkan model NTC pada Wacana L4-B adalah ...</p>",
              options: [
                { id: "OPT_A", html: "hambatan meningkat karena nilai $1/T$ meningkat" },
                { id: "OPT_B", html: "hambatan meningkat karena suhu semakin tinggi" },
                { id: "OPT_C", html: "hambatan menurun karena nilai $\\left(\\dfrac{1}{T} - \\dfrac{1}{T_0}\\right)$ bernilai negatif" },
                { id: "OPT_D", html: "hambatan tetap karena nilai $\\beta$ konstan" },
                { id: "OPT_E", html: "hambatan langsung menjadi nol karena NTC bersifat nonlinier" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Substitusi $T = 330 &gt; T_0 = 300$: karena penyebut lebih besar, maka $\\frac{1}{330} &lt; \\frac{1}{300} \\implies$ <span class="text-red-600 font-bold">$\\left(\\frac{1}{T} - \\frac{1}{T_0}\\right) &lt; 0$ (negatif)</span>.</li>' +
                  '<li>Pada fungsi eksponen $\\exp[\\text{negatif}]$, nilainya berada di bawah $1$, sehingga $R_T &lt; R_0$ (<span class="text-red-600 font-bold">hambatan menurun</span>)&mdash;selaras dengan nama <em>Negative Temperature Coefficient</em>!</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 24 -> W4-LBI-L4-06 (PGK_TABEL 4 Baris Benar/Salah + Tabel Sensor X & Y)
        {
          item_id: "W4-LBI-L4-06",
          level: 4,
          topik: "Literasi Sains Kuantitatif",
          subtopik: "Evaluasi Data Sensor RTD",
          format: "PGK_TABEL",
          t_min: 14,
          t_soft: 95,
          shuffle: true,
          passage_id: "W4-LBI-L4-B",
          source_label: "TO-1 Prosus Inten (LBI No. 13)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Dua buah sensor RTD berbeda ditempatkan pada lingkungan yang sama dengan hasil pengukuran berikut:</p>" +
                '<div class="overflow-x-auto my-3">' +
                  '<table class="w-full text-xs sm:text-sm border border-slate-300 border-collapse rounded-lg overflow-hidden">' +
                    '<thead>' +
                      '<tr class="bg-slate-100 text-slate-800">' +
                        '<th class="border border-slate-300 px-3 py-2 text-center font-bold">Sensor</th>' +
                        '<th class="border border-slate-300 px-3 py-2 text-center font-bold">$R_0\\;(\\Omega)$</th>' +
                        '<th class="border border-slate-300 px-3 py-2 text-center font-bold">$\\alpha\\;(/^\\circ\\text{C})$</th>' +
                        '<th class="border border-slate-300 px-3 py-2 text-center font-bold">$T_0\\;(^\\circ\\text{C})$</th>' +
                        '<th class="border border-slate-300 px-3 py-2 text-center font-bold">$R_T$ Terukur</th>' +
                      "</tr>" +
                    "</thead>" +
                    "<tbody>" +
                      '<tr class="bg-white">' +
                        '<td class="border border-slate-300 px-3 py-2 text-center font-bold">X</td>' +
                        '<td class="border border-slate-300 px-3 py-2 text-center">$100$</td>' +
                        '<td class="border border-slate-300 px-3 py-2 text-center">$0{,}00385$</td>' +
                        '<td class="border border-slate-300 px-3 py-2 text-center">$0$</td>' +
                        '<td class="border border-slate-300 px-3 py-2 text-center font-semibold">$119{,}25\\;\\Omega$</td>' +
                      "</tr>" +
                      '<tr class="bg-slate-50">' +
                        '<td class="border border-slate-300 px-3 py-2 text-center font-bold">Y</td>' +
                        '<td class="border border-slate-300 px-3 py-2 text-center">$200$</td>' +
                        '<td class="border border-slate-300 px-3 py-2 text-center">$0{,}00385$</td>' +
                        '<td class="border border-slate-300 px-3 py-2 text-center">$0$</td>' +
                        '<td class="border border-slate-300 px-3 py-2 text-center font-semibold">$238{,}50\\;\\Omega$</td>' +
                      "</tr>" +
                    "</tbody>" +
                  "</table>" +
                "</div>" +
                "<p>Berdasarkan data tabel dan rumus RTD pada Wacana L4-B, tentukan apakah setiap pernyataan analisis berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                { id: "R1", html: "Kedua sensor berada pada suhu lingkungan yang sama." },
                { id: "R2", html: "Suhu yang terukur oleh Sensor X adalah $50^\\circ\\text{C}$." },
                { id: "R3", html: "Suhu yang terukur oleh Sensor Y adalah $45^\\circ\\text{C}$." },
                { id: "R4", html: "Sensor Y lebih sensitif daripada Sensor X karena perubahan hambatannya per $^\\circ\\text{C}$ lebih besar." }
              ],
              ansB64: _e("1B-2B-3S-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Hitung suhu Sensor X:</strong> $119{,}25 = 100(1 + 0{,}00385 T_X) \\implies 0{,}1925 = 0{,}00385 T_X \\implies$ <span class="text-red-600 font-bold">$T_X = 50^\\circ\\text{C}$</span> (Pernyataan 2 <strong>Benar</strong>).</li>' +
                  '<li><strong>Hitung suhu Sensor Y:</strong> $238{,}50 = 200(1 + 0{,}00385 T_Y) \\implies 0{,}1925 = 0{,}00385 T_Y \\implies$ <span class="text-red-600 font-bold">$T_Y = 50^\\circ\\text{C}$</span> (Pernyataan 1 <strong>Benar</strong>; Pernyataan 3 <strong>Salah</strong> karena bukan $45^\\circ\\text{C}$!).</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Perubahan hambatan per $^\\circ\\text{C}$ ($\\Delta R / \\Delta T = R_0\\alpha$): Sensor Y $= 200 \\times 0{,}00385 = 0{,}77\\;\\Omega/^\\circ\\text{C}$, dua kali lebih besar daripada Sensor X ($0{,}385\\;\\Omega/^\\circ\\text{C}$).</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 5 — HOTS PUNCAK: EVALUASI GALAT SAINS & SINTESIS LINTAS TEKS (No. 25 s.d. No. 30)
      ====================================================================== */
      5: [
        // No. 25 -> W4-LBI-L5-01
        {
          item_id: "W4-LBI-L5-01",
          level: 5,
          topik: "Evaluasi Kritis Sains",
          subtopik: "Analisis Galat Pengukuran",
          format: "PG_5",
          t_min: 12,
          t_soft: 95,
          shuffle: true,
          passage_id: "W4-LBI-L5-A",
          source_label: "TO-1 Prosus Inten (LBI No. 14)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah sensor RTD dengan spesifikasi $R_0 = 100\\;\\Omega$ pada $0^\\circ\\text{C}$ dan $\\alpha = 0{,}00385/^\\circ\\text{C}$ dipasang dengan kabel penghubung seri yang memiliki hambatan tambahan tetap $R_{\\text{kabel}} = 2\\;\\Omega$. Jika suhu lingkungan sebenarnya adalah $50^\\circ\\text{C}$, analisis dampak kesalahan pemasangan tersebut terhadap pembacaan suhu alat adalah ...</p>",
              options: [
                { id: "OPT_A", html: "hambatan total terukur menjadi $138{,}50\\;\\Omega$, sehingga suhu terbaca $100^\\circ\\text{C}$ (lebih tinggi)." },
                { id: "OPT_B", html: "hambatan total terukur menjadi $121{,}25\\;\\Omega$, sehingga suhu terbaca sekitar $55{,}2^\\circ\\text{C}$ (lebih tinggi dari suhu sebenarnya)." },
                { id: "OPT_C", html: "hambatan total terukur menjadi $117{,}25\\;\\Omega$, sehingga suhu terbaca sekitar $44{,}8^\\circ\\text{C}$ (lebih rendah dari suhu sebenarnya)." },
                { id: "OPT_D", html: "hambatan total terukur menjadi $121{,}25\\;\\Omega$, sehingga suhu terbaca $60{,}0^\\circ\\text{C}$ (lebih tinggi dari suhu sebenarnya)." },
                { id: "OPT_E", html: "hambatan total terukur tetap $119{,}25\\;\\Omega$, sehingga suhu terbaca tetap $50^\\circ\\text{C}$ karena kabel tidak memengaruhi pengukuran." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hambatan murni sensor pada $50^\\circ\\text{C}$: $R_{50} = 100[1 + 0{,}00385(50)] = 119{,}25\\;\\Omega$.</li>" +
                  '<li>Tambah hambatan seri kabel $2\\;\\Omega$: <span class="text-red-600 font-bold">$R_{\\text{terukur}} = 119{,}25 + 2 = 121{,}25\\;\\Omega$</span>.</li>' +
                  '<li>Alat ukur mengonversi $121{,}25\\;\\Omega$ menjadi suhu: $121{,}25 = 100(1 + 0{,}00385 T_{\\text{baca}}) \\implies T_{\\text{baca}} = \\frac{0{,}2125}{0{,}00385} \\approx$ <span class="text-red-600 font-bold">$55{,}2^\\circ\\text{C}$ (lebih tinggi dari suhu asli $50^\\circ\\text{C}$)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 26 -> W4-LBI-L5-02 (ISIAN_ANGKA)
        {
          item_id: "W4-LBI-L5-02",
          level: 5,
          topik: "Literasi Sains Kuantitatif",
          subtopik: "Perhitungan Reaksi Teks",
          format: "ISIAN_ANGKA",
          t_min: 12,
          t_soft: 90,
          shuffle: false,
          passage_id: "W4-LBI-L5-A",
          source_label: "TO-1 Prosus Inten (LBI No. 26, Format Isian Bulat)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Mengacu pada persamaan reaksi setara pada Bagian 2 Wacana L5-A, jika sebanyak $1{,}2\\text{ mol}$ kriolit ($\\text{Na}_3\\text{AlF}_6$) direaksikan dengan $0{,}8\\text{ mol}$ besi(III) oksida ($\\text{Fe}_2\\text{O}_3$), berapakah jumlah aluminium oksida ($\\text{Al}_2\\text{O}_3$) yang dihasilkan dalam satuan <strong>milimol</strong> ($1\\text{ mol} = 1.000\\text{ milimol}$)? <em>(Ketik hanya angka bulat tanpa spasi atau satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("600"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek perbandingan koefisien reaksi: $\\text{Na}_3\\text{AlF}_6 : \\text{Fe}_2\\text{O}_3 : \\text{Al}_2\\text{O}_3 = 2 : 1 : 1$.</li>" +
                  '<li>Cari pereaksi pembatas: $\\frac{1{,}2}{2} = 0{,}6$ (kriolit) vs $\\frac{0{,}8}{1} = 0{,}8$ ($\\text{Fe}_2\\text{O}_3$) $\\implies$ <span class="text-red-600 font-bold">kriolit habis lebih dulu</span>!</li>' +
                  "<li>Mol $\\text{Al}_2\\text{O}_3$ terbentuk $= \\frac{1}{2} \\times 1{,}2 = 0{,}6\\text{ mol}$.</li>" +
                  '<li>Konversi ke milimol: $0{,}6 \\times 1.000 =$ <span class="text-red-600 font-bold">$600$ milimol</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 27 -> W4-LBI-L5-03 (PGK_MULTI_2 — P1+P3, tanpa awalan (P1) di HTML opsi)
        {
          item_id: "W4-LBI-L5-03",
          level: 5,
          topik: "Evaluasi Sains Terapan",
          subtopik: "Pemilihan Pernyataan Benar",
          format: "PGK_MULTI_2",
          t_min: 14,
          t_soft: 95,
          shuffle: true,
          passage_id: "W4-LBI-L5-A",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (LBI Teks 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Berdasarkan informasi pada Bagian 1 Wacana L5-A, pilihlah <strong>DUA</strong> pernyataan yang <strong>PASTI BENAR</strong> mengenai perilaku komponen sensor listrik!</p>",
              options: [
                { id: "P1", html: "Semakin terang intensitas cahaya ($E$) yang mengenai sensor LDR, nilai hambatannya ($R$) semakin kecil." },
                { id: "P2", html: "Penambahan hambatan kabel seri pada sensor RTD menyebabkan suhu terbaca selalu lebih rendah daripada suhu sebenarnya." },
                { id: "P3", html: "Termistor NTC dan LDR sama-sama tergolong komponen nonlinier yang hambatannya menurun saat stimulus utamanya meningkat." },
                { id: "P4", html: "Hambatan kabel penghubung seri pada RTD berubah drastis secara linier mengikuti suhu ruang." },
                { id: "P5", html: "Sensor RTD platina tidak dapat digunakan untuk mengukur suhu karena hubungan hambatannya bersifat nonlinier." }
              ],
              ansB64: _e("P1+P3"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> Pada $R = kE^{-\\gamma}$ ($\\gamma &gt; 0$), semakin besar intensitas cahaya $E$, nilai hambatan $R$ semakin kecil.</li>' +
                  "<li><strong>Pernyataan 2 (Salah):</strong> Hambatan seri justru menambah $R_{\\text{terukur}}$ sehingga suhu terbaca menjadi <em>lebih tinggi</em> (bukan lebih rendah).</li>" +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> Teks eksplisit menyatakan NTC dan LDR bersifat nonlinier serta hambatannya menurun saat suhu/intensitas cahaya meningkat.</li>' +
                  "<li><strong>Pernyataan 4 &amp; 5 (Salah):</strong> Teks menyebut $R_{\\text{kabel}}$ tetap tidak berubah terhadap suhu, dan RTD justru bersifat linier.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 28 -> W4-LBI-L5-04
        {
          item_id: "W4-LBI-L5-04",
          level: 5,
          topik: "Sintesis Nilai & Sikap Penulis",
          subtopik: "Puisi",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W4-LBI-L5-B",
          source_label: "TO-1 Prosus Inten (LBI No. 18 & No. 19)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Jika ditinjau dari pengulangan kata <em>bahasa</em> dan <em>bangsa</em> serta seruan pada bait terakhir Teks A Wacana L5-B, sikap utama penyair terhadap bahasa paling tepat disimpulkan sebagai ...</p>",
              options: [
                { id: "OPT_A", html: "bahasa adalah warisan budaya yang wajib dijaga karena menjadi fondasi tak terpisahkan dari eksistensi dan keberlangsungan bangsa." },
                { id: "OPT_B", html: "bahasa daerah hanya bernilai estetis ketika dibacakan dalam pementasan karya sastra klasik." },
                { id: "OPT_C", html: "masyarakat harus menolak seluruh kemajuan budaya global demi menjaga kemurnian kosakata lama." },
                { id: "OPT_D", html: "tanpa mempelajari bahasa asing sejak dini, suatu bangsa tidak mungkin bertahan di era modern." },
                { id: "OPT_E", html: "bahasa hanyalah pelengkap kebudayaan yang kedudukannya tidak berkaitan dengan jati diri pemuda." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Perhatikan bait penutup Teks A: <span class="text-red-600 font-bold">&ldquo;Lupa ke bahasa tiadakan pernah&rdquo;</span> dan <span class="text-red-600 font-bold">&ldquo;Bahasa bangsa janganlah kalah&rdquo;</span> serta pasangan sejajar <em>di situ bangsa / di sana bahasa</em>.</li>' +
                  '<li>Penyair menegaskan bahwa <span class="text-red-600 font-bold">bahasa adalah warisan budaya yang wajib dijaga karena menjadi fondasi tak terpisahkan dari eksistensi dan keberlangsungan bangsa</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 29 -> W4-LBI-L5-05 (PGK_TABEL 4 Baris Benar/Salah)
        {
          item_id: "W4-LBI-L5-05",
          level: 5,
          topik: "Sintesis Lintas Teks",
          subtopik: "Evaluasi Hubungan Teks A & Teks B",
          format: "PGK_TABEL",
          t_min: 14,
          t_soft: 95,
          shuffle: true,
          passage_id: "W4-LBI-L5-B",
          source_label: "Pengembangan HOTS LBI SNBT",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Tentukan apakah setiap pernyataan sintesis mengenai <strong>Teks A</strong> dan <strong>Teks B</strong> pada Wacana L5-B berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Baik Teks A maupun Teks B sama-sama memandang pentingnya kebanggaan generasi muda terhadap bahasa bangsanya."
                },
                {
                  id: "R2",
                  html: "Teks B menyarankan agar Indonesia melarang total masuknya produk budaya asing seperti K-Pop demi menjaga bahasa Indonesia."
                },
                {
                  id: "R3",
                  html: "Teks A menyampaikan gagasan secara puitis-emotif, sedangkan Teks B menyajikannya secara informatif-analitis dengan konteks ekonomi budaya modern."
                },
                {
                  id: "R4",
                  html: "Penghilangan larik <em>&ldquo;Lupa ke bahasa tiadakan pernah&rdquo;</em> pada Teks A akan mengurangi penekanan keteguhan mempertahankan identitas kebangsaan."
                }
              ],
              ansB64: _e("1B-2S-3B-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> Teks A menyerukan &ldquo;Ingat pemuda... bahasa bangsa janganlah kalah&rdquo;; Teks B menekankan agar generasi muda tetap bangga pada bahasa bangsanya.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Salah</span>):</strong> Teks B justru menyebut <span class="text-red-600 font-bold">&ldquo;tanpa menutup diri dari pergaulan global&rdquo;</span> (bukan melarang total!).</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> Teks A berbentuk puisi bermajas, sedangkan Teks B eksposisi informatif-analitis.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Larik <em>&ldquo;Lupa ke bahasa tiadakan pernah&rdquo;</em> merupakan penegas komitmen teguh menjaga identitas bahasa.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 30 -> W4-LBI-L5-06
        {
          item_id: "W4-LBI-L5-06",
          level: 5,
          topik: "Literasi Ekonomi Kritis",
          subtopik: "Dampak Insentif Pajak pada Kurva",
          format: "PG_5",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "W4-LBI-L5-B",
          source_label: "TO-1 Prosus Inten (LBI No. 10)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Merujuk pada kasus harga album impor pada Teks B Wacana L5-B (harga asal $\\text{Rp}300.000{,}00$ menjadi $\\text{Rp}500.000{,}00$ di Indonesia akibat pajak berlapis), apabila pemerintah memberikan insentif (keringanan) pajak kepada penjual/distributor album di Indonesia, dampak langsung yang terjadi pada kurva pasar adalah ...</p>",
              options: [
                { id: "OPT_A", html: "kurva permintaan bergeser ke kanan atas" },
                { id: "OPT_B", html: "kurva permintaan bergeser ke kiri bawah" },
                { id: "OPT_C", html: "kurva penawaran bergeser ke kiri atas" },
                { id: "OPT_D", html: "kurva penawaran bergeser ke kanan bawah" },
                { id: "OPT_E", html: "kurva permintaan dan penawaran tidak mengalami perubahan apa pun" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kenali siapa penerima kebijakannya: <span class="text-red-600 font-bold">penjual/distributor</span> $\\rightarrow$ yang terpengaruh langsung adalah sisi <span class="text-red-600 font-bold">PENAWARAN (<em>Supply</em>)</span>, bukan permintaan!</li>' +
                  "<li>Insentif/keringanan pajak menurunkan biaya pokok penjual $\\rightarrow$ pada setiap tingkat harga, penjual sanggup menawarkan barang lebih banyak (atau harga jual menjadi lebih murah).</li>" +
                  '<li>Penambahan penawaran menggeser <span class="text-red-600 font-bold">kurva penawaran ke kanan bawah</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ]
    }
  };
})();
// END_OF_QUESTIONS_W4_LBI_VERIFIED