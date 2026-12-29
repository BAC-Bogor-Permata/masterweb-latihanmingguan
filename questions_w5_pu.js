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
     HELPER INLINE SVG STATISTIKA RESPONSIF (2 DIAGRAM: NO. 6 & NO. 18)
  ========================================================================== */

  /**
   * No. 6: Diagram Lingkaran Alokasi Anggaran Perusahaan (Set A & Set B dinamis).
   * Urutan searah jarum jam mulai pukul 12 (-90 deg): SDM -> R&D -> Operasional -> Pemasaran.
   */
  function svgPieNo6(sdmPct, rdPct, opPct, pemPct) {
    var cx = 135;
    var cy = 112;
    var r = 82;
    var slices = [
      { label: "SDM", pct: sdmPct, fill: "#93a8d4", textR: 0.63 },
      { label: "R&D", pct: rdPct, fill: "#86bdb4", textR: 0.62 },
      { label: "Operasional", pct: opPct, fill: "#cbd2dc", textR: 0.60 },
      { label: "Pemasaran", pct: pemPct, fill: "#d99b66", textR: 0.60 }
    ];

    var startDeg = -90;
    var pathsHtml = "";
    var labelsHtml = "";

    for (var i = 0; i < slices.length; i++) {
      var s = slices[i];
      var sweepDeg = (s.pct / 100) * 360;
      var endDeg = startDeg + sweepDeg;
      var midDeg = startDeg + sweepDeg / 2;

      var rad1 = (startDeg * Math.PI) / 180;
      var rad2 = (endDeg * Math.PI) / 180;
      var radM = (midDeg * Math.PI) / 180;

      var x1 = (cx + r * Math.cos(rad1)).toFixed(2);
      var y1 = (cy + r * Math.sin(rad1)).toFixed(2);
      var x2 = (cx + r * Math.cos(rad2)).toFixed(2);
      var y2 = (cy + r * Math.sin(rad2)).toFixed(2);
      var largeArc = sweepDeg > 180 ? 1 : 0;

      pathsHtml +=
        '<path d="M ' + cx + " " + cy + " L " + x1 + " " + y1 +
        " A " + r + " " + r + " 0 " + largeArc + " 1 " + x2 + " " + y2 +
        ' Z" fill="' + s.fill + '" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round" />';

      var lx = (cx + r * s.textR * Math.cos(radM)).toFixed(1);
      var ly = (cy + r * s.textR * Math.sin(radM)).toFixed(1);

      labelsHtml +=
        '<text x="' + lx + '" y="' + (Number(ly) - 3).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">' + s.label + "</text>" +
        '<text x="' + lx + '" y="' + (Number(ly) + 12).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">' + s.pct + "%</text>";

      startDeg = endDeg;
    }

    return (
      '<svg viewBox="0 0 270 224" class="mx-auto my-3 max-w-[260px] w-full h-auto" role="img" aria-label="Diagram lingkaran alokasi anggaran Perusahaan X">' +
        pathsHtml +
        labelsHtml +
      "</svg>"
    );
  }

  /**
   * No. 18: Diagram Batang Rata-Rata Harga Cabai Merah Jan–Mei (Set A & Set B dinamis).
   */
  function svgBarNo18(values) {
    var months = ["Jan", "Feb", "Mar", "Apr", "Mei"];
    var maxVal = 70;
    var baseY = 166;
    var chartH = 122;
    var barW = 36;
    var startX = 52;
    var gapX = 56;
    var barsHtml = "";

    for (var i = 0; i < months.length; i++) {
      var val = values[i];
      var h = (val / maxVal) * chartH;
      var x = startX + i * gapX;
      var y = baseY - h;
      var cx = x + barW / 2;

      barsHtml +=
        '<rect x="' + x + '" y="' + y.toFixed(1) + '" width="' + barW + '" height="' + h.toFixed(1) + '" rx="3" fill="#5b72b4" stroke="#1e293b" stroke-width="1.2" />' +
        '<text x="' + cx + '" y="' + (y - 7).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">' + val + "K</text>" +
        '<text x="' + cx + '" y="' + (baseY + 18) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">' + months[i] + "</text>";
    }

    return (
      '<svg viewBox="0 0 348 196" class="mx-auto my-3 max-w-[320px] w-full h-auto" role="img" aria-label="Diagram batang rata-rata harga cabai merah Januari hingga Mei">' +
        '<text x="14" y="18" font-size="12" font-weight="800" fill="#0f172a">Harga (Rp Ribu)</text>' +
        '<!-- Sumbu Y -->' +
        '<line x1="34" y1="166" x2="34" y2="30" stroke="#1e293b" stroke-width="2" />' +
        '<polyline points="29,37 34,29 39,37" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
        '<!-- Sumbu X -->' +
        '<line x1="34" y1="166" x2="334" y2="166" stroke="#1e293b" stroke-width="2" />' +
        '<polyline points="327,161 335,166 327,171" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
        barsHtml +
      "</svg>"
    );
  }

  // Helper tabel BBM No. 4 (Tailwind rapi)
  function bbmTableNo4(rows) {
    var bodyHtml = rows
      .map(function (r, idx) {
        var bg = idx % 2 === 0 ? "bg-white" : "bg-slate-50";
        return (
          '<tr class="' + bg + '">' +
            '<td class="border border-slate-300 px-3 py-2 text-center font-bold text-slate-800">' + r[0] + "</td>" +
            '<td class="border border-slate-300 px-3 py-2 text-center">' + r[1] + "</td>" +
            '<td class="border border-slate-300 px-3 py-2 text-center font-semibold">' + r[2] + "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<div class="overflow-x-auto my-3">' +
        '<table class="w-full max-w-md mx-auto text-xs sm:text-sm border border-slate-300 border-collapse rounded-lg overflow-hidden">' +
          '<thead>' +
            '<tr class="bg-slate-100 text-slate-800">' +
              '<th class="border border-slate-300 px-3 py-2 text-center font-bold">Jenis Mobil</th>' +
              '<th class="border border-slate-300 px-3 py-2 text-center font-bold">Konsumsi BBM (Liter)</th>' +
              '<th class="border border-slate-300 px-3 py-2 text-center font-bold">Total Biaya Operasional (Rp)</th>' +
            "</tr>" +
          "</thead>" +
          "<tbody>" + bodyHtml + "</tbody>" +
        "</table>" +
      "</div>"
    );
  }

  // Helper tabel Harga Buah No. 12 (Tailwind rapi)
  function buahTableNo12(rows) {
    var bodyHtml = rows
      .map(function (r, idx) {
        var bg = idx % 2 === 0 ? "bg-white" : "bg-slate-50";
        return (
          '<tr class="' + bg + '">' +
            '<td class="border border-slate-300 px-3 py-2 text-center font-bold text-slate-800">' + r[0] + "</td>" +
            '<td class="border border-slate-300 px-3 py-2 text-center">' + r[1] + "</td>" +
            '<td class="border border-slate-300 px-3 py-2 text-center font-semibold">' + r[2] + "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<div class="overflow-x-auto my-3">' +
        '<table class="w-full max-w-md mx-auto text-xs sm:text-sm border border-slate-300 border-collapse rounded-lg overflow-hidden">' +
          '<thead>' +
            '<tr class="bg-slate-100 text-slate-800">' +
              '<th class="border border-slate-300 px-3 py-2 text-center font-bold">Komoditas</th>' +
              '<th class="border border-slate-300 px-3 py-2 text-center font-bold">Harga Beli / kg</th>' +
              '<th class="border border-slate-300 px-3 py-2 text-center font-bold">Harga Jual / kg</th>' +
            "</tr>" +
          "</thead>" +
          "<tbody>" + bodyHtml + "</tbody>" +
        "</table>" +
      "</div>"
    );
  }

  /* ==========================================================================
     BANK SOAL W5_PU — 30 BUTIR LENGKAP (6 SOAL x 5 LEVEL + 13 VARIAN SET B)
  ========================================================================== */
  window.LATIHAN_BANK["W5_PU"] = {
    week_id: "W5",
    subtes: "PU",
    subtes_name: "Penalaran Umum",
    levels: {
      /* ======================================================================
         LEVEL 1 — FONDASI SANGAT DASAR (No. 1 s.d. No. 6)
      ====================================================================== */
      1: [
        // No. 1 -> W5-PU-L1-01
        {
          item_id: "W5-PU-L1-01",
          level: 1,
          topik: "Penalaran Deduktif",
          subtopik: "Silogisme Disjunktif",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Malam ini, Luvena akan pergi menghadiri konser musik atau belajar untuk ujian UTBK esok hari. Ternyata, konser musik malam ini dibatalkan oleh pihak penyelenggara karena kendala cuaca ekstrem.</p>" +
                "<p>Simpulan yang pasti benar berdasarkan pernyataan tersebut adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Luvena tetap pergi ke lokasi konser untuk memastikan pembatalan." },
                { id: "OPT_B", html: "Luvena tidak belajar dan memilih untuk tidur lebih awal." },
                { id: "OPT_C", html: "Luvena belajar untuk ujian UTBK esok hari." },
                { id: "OPT_D", html: "Luvena kecewa dan tidak melakukan aktivitas apa pun malam ini." },
                { id: "OPT_E", html: "Luvena menunggu konser dijadwal ulang malam ini." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Bentuk logika premis: $P \\lor Q$ ($P$: menghadiri konser musik, $Q$: belajar untuk UTBK).</li>" +
                  "<li>Fakta lapangan: konser dibatalkan ($\\sim P$).</li>" +
                  '<li>Pakai hukum silogisme disjunktif (<em>Modus Tollendo Ponens</em>): <span class="text-red-600 font-bold">$(P \\lor Q)$ dan $\\sim P \\implies Q$</span>. Maka <span class="text-red-600 font-bold">Luvena belajar untuk ujian UTBK esok hari</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 2 -> W5-PU-L1-02
        {
          item_id: "W5-PU-L1-02",
          level: 1,
          topik: "Penalaran Deduktif",
          subtopik: "Silogisme Hipotesis",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 8)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Danish merawat tanaman anggur di kebunnya. Dalam buku panduan perawatan tanaman anggur disebutkan, jika ia memberi pupuk organik secara rutin dan memangkas ranting setiap minggu, tanaman tersebut akan tumbuh sehat. Kesehatan tanaman anggur adalah kunci keberhasilan produksi buah. Buku panduan itu juga menuliskan bahwa jika tumbuh sehat, tanaman anggur akan menghasilkan banyak buah.</p>" +
                "<p>Berdasarkan pernyataan di atas, kesimpulan yang <strong>PALING TEPAT</strong> adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Jika Danish memberi pupuk secara rutin dan memangkas ranting setiap minggu, tanaman tersebut akan menghasilkan banyak buah." },
                { id: "OPT_B", html: "Jika tanaman anggur menghasilkan banyak buah, tanaman tersebut tumbuh sehat di kebunnya." },
                { id: "OPT_C", html: "Danish memberi pupuk organik secara rutin dan rajin memangkas ranting anggurnya setiap minggu." },
                { id: "OPT_D", html: "Jika tanaman anggur tumbuh sehat di kebunnya, Danish memberi pupuk secara rutin dan memangkasnya." },
                { id: "OPT_E", html: "Danish tidak memberi pupuk secara rutin dan tidak memangkas tanaman anggur sehingga tanaman tersebut tidak tumbuh sehat." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Tulis dua rantai implikasi: $(P \\land Q) \\rightarrow R$ (pupuk dan pangkas $\\rightarrow$ tumbuh sehat) dan $R \\rightarrow S$ (tumbuh sehat $\\rightarrow$ menghasilkan banyak buah).</li>" +
                  '<li>Sambungkan langsung dengan silogisme hipotesis: <span class="text-red-600 font-bold">$(P \\land Q) \\rightarrow S$</span>.</li>' +
                  '<li>Opsi pengecoh keliru karena membalik arah panah (konvers) atau berasumsi Danish pasti sudah melakukannya. Simpulan tepat: <span class="text-red-600 font-bold">Jika Danish memberi pupuk secara rutin dan memangkas ranting setiap minggu, tanaman tersebut akan menghasilkan banyak buah</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 3 -> W5-PU-L1-03
        {
          item_id: "W5-PU-L1-03",
          level: 1,
          topik: "Penalaran Induktif",
          subtopik: "Simpulan Paling Mungkin Benar",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 6)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Pemerintah menerapkan kebijakan insentif pajak bagi perusahaan yang menggunakan energi ramah lingkungan (EBT). Setelah setahun berjalan, tercatat $60\\%$ industri manufaktur berskala besar telah mengadopsi panel surya sebagai sumber energi operasional sekunder, dan emisi karbon di kawasan industri berkurang secara signifikan.</p>" +
                "<p>Berdasarkan paragraf tersebut, manakah simpulan yang <strong>paling mungkin benar</strong>?</p>",
              options: [
                { id: "OPT_A", html: "Kebijakan insentif pajak berhasil merangsang industri besar untuk beralih ke praktik operasional yang lebih hijau." },
                { id: "OPT_B", html: "Industri manufaktur skala kecil terhambat mengadopsi panel surya karena aturan insentif pajak yang berbelit-belit." },
                { id: "OPT_C", html: "Seluruh kawasan industri di negara tersebut saat ini sudah terbebas sepenuhnya dari polusi udara berbahaya." },
                { id: "OPT_D", html: "Penggunaan panel surya terbukti memangkas biaya pengeluaran listrik perusahaan hingga setengahnya." },
                { id: "OPT_E", html: "Pemerintah akan mencabut kebijakan insentif pajak karena target penurunan emisi karbon telah tercapai." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek dua fakta langsung di teks: kebijakan insentif pajak EBT berjalan $1$ tahun $\\rightarrow$ <span class="text-red-600 font-bold">$60\\%$ industri besar adopsi panel surya dan emisi karbon berkurang signifikan</span>.</li>' +
                  "<li>Singkirkan opsi ekstrem/mengarang di luar teks: industri kecil tidak dibahas, tidak ada klaim &ldquo;terbebas sepenuhnya&rdquo;, angka setengah biaya tidak disebut, dan rencana pencabutan pajak tidak ada.</li>" +
                  '<li>Simpulan paling logis adalah <span class="text-red-600 font-bold">Kebijakan insentif pajak berhasil merangsang industri besar untuk beralih ke praktik operasional yang lebih hijau</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 4 -> W5-PU-L1-04 (Bervarian A & B, shuffle: false)
        {
          item_id: "W5-PU-L1-04",
          level: 1,
          topik: "Penalaran Kuantitatif",
          subtopik: "Efisiensi Biaya per Satuan",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 30)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah perusahaan logistik menguji konsumsi bahan bakar dari empat jenis mobil operasional baru sejauh $100\\text{ km}$:</p>" +
                bbmTableNo4([
                  ["Mobil W", "8", "Rp100.000"],
                  ["Mobil X", "6", "Rp90.000"],
                  ["Mobil Y", "10", "Rp110.000"],
                  ["Mobil Z", "5", "Rp85.000"]
                ]) +
                "<p>Jika perusahaan mengutamakan efisiensi biaya per liter BBM yang paling murah (nilai Rupiah per Liter terkecil), jenis mobil manakah yang harus dipilih?</p>",
              options: [
                { id: "OPT_A", html: "Mobil W" },
                { id: "OPT_B", html: "Mobil X" },
                { id: "OPT_C", html: "Mobil Y" },
                { id: "OPT_D", html: "Mobil Z" },
                { id: "OPT_E", html: "Semua mobil memiliki efisiensi biaya per liter yang sama" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung biaya per liter $= \\frac{\\text{Total Biaya}}{\\text{Konsumsi BBM}}$ untuk keempat mobil: $W = \\frac{100.000}{8} = \\text{Rp}12.500/\\text{L}$; $X = \\frac{90.000}{6} = \\text{Rp}15.000/\\text{L}$; <span class="text-red-600 font-bold">$Y = \\frac{110.000}{10} = \\text{Rp}11.000/\\text{L}$</span>; $Z = \\frac{85.000}{5} = \\text{Rp}17.000/\\text{L}$.</li>' +
                  '<li>Nilai Rupiah per liter terkecil adalah <span class="text-red-600 font-bold">Mobil Y (Opsi C)</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sebuah perusahaan logistik menguji konsumsi bahan bakar dari empat jenis mobil operasional baru sejauh $100\\text{ km}$:</p>" +
                bbmTableNo4([
                  ["Mobil W", "8", "Rp96.000"],
                  ["Mobil X", "6", "Rp78.000"],
                  ["Mobil Y", "10", "Rp130.000"],
                  ["Mobil Z", "5", "Rp55.000"]
                ]) +
                "<p>Jika perusahaan mengutamakan efisiensi biaya per liter BBM yang paling murah (nilai Rupiah per Liter terkecil), jenis mobil manakah yang harus dipilih?</p>",
              options: [
                { id: "OPT_A", html: "Mobil W" },
                { id: "OPT_B", html: "Mobil X" },
                { id: "OPT_C", html: "Mobil Y" },
                { id: "OPT_D", html: "Mobil Z" },
                { id: "OPT_E", html: "Semua mobil memiliki efisiensi biaya per liter yang sama" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung biaya per liter $= \\frac{\\text{Total Biaya}}{\\text{Konsumsi BBM}}$ untuk keempat mobil: $W = \\frac{96.000}{8} = \\text{Rp}12.000/\\text{L}$; $X = \\frac{78.000}{6} = \\text{Rp}13.000/\\text{L}$; $Y = \\frac{130.000}{10} = \\text{Rp}13.000/\\text{L}$; <span class="text-red-600 font-bold">$Z = \\frac{55.000}{5} = \\text{Rp}11.000/\\text{L}$</span>.</li>' +
                  '<li>Nilai Rupiah per liter terkecil adalah <span class="text-red-600 font-bold">Mobil Z (Opsi D)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 5 -> W5-PU-L1-05 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W5-PU-L1-05",
          level: 1,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pola Deret Bertingkat",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 50,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 26)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Seorang petani mencatat hasil panen buah naga di kebunnya membentuk suatu pola deret tertentu. Pada hari pertama ia memanen $12\\text{ kg}$, hari kedua $15\\text{ kg}$, hari ketiga $19\\text{ kg}$, dan hari keempat $24\\text{ kg}$. Jika pola penambahan hasil panen ini terus berlanjut secara konsisten, berapakah berat buah naga (dalam kg) yang dipanen pada hari ketujuh? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("45"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek pertambahan tiap hari pada $12, 15, 19, 24$: polanya <span class="text-red-600 font-bold">$+3, +4, +5$</span> (selalu naik $+1$).</li>' +
                  '<li>Lanjutkan hingga hari ke-7: Hari $5 = 24 + 6 = 30$; Hari $6 = 30 + 7 = 37$; Hari $7 = 37 + 8 =$ <span class="text-red-600 font-bold">$45$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Seorang petani mencatat hasil panen buah naga di kebunnya membentuk suatu pola deret tertentu. Pada hari pertama ia memanen $10\\text{ kg}$, hari kedua $13\\text{ kg}$, hari ketiga $17\\text{ kg}$, dan hari keempat $22\\text{ kg}$. Jika pola penambahan hasil panen ini terus berlanjut secara konsisten, berapakah berat buah naga (dalam kg) yang dipanen pada hari ketujuh? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("43"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek pertambahan tiap hari pada $10, 13, 17, 22$: polanya <span class="text-red-600 font-bold">$+3, +4, +5$</span> (selalu naik $+1$).</li>' +
                  '<li>Lanjutkan hingga hari ke-7: Hari $5 = 22 + 6 = 28$; Hari $6 = 28 + 7 = 35$; Hari $7 = 35 + 8 =$ <span class="text-red-600 font-bold">$43$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 6 -> W5-PU-L1-06 (Bervarian A & B + INLINE SVG Pie Chart)
        {
          item_id: "W5-PU-L1-06",
          level: 1,
          topik: "Penalaran Kuantitatif",
          subtopik: "Interpretasi Diagram Lingkaran",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 28)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Total anggaran yang dikeluarkan oleh Perusahaan X pada tahun ini adalah $\\text{Rp}2.000.000.000$ ($2$ miliar rupiah), dengan alokasi persentase pada diagram berikut: Pemasaran $35\\%$, Operasional $30\\%$, Riset &amp; Pengembangan (R&amp;D) $25\\%$, dan Sumber Daya Manusia (SDM) $10\\%$.</p>" +
                svgPieNo6(10, 25, 30, 35) +
                "<p>Berapakah selisih jumlah uang yang dialokasikan untuk bagian Pemasaran dengan bagian Sumber Daya Manusia?</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}200.000.000$" },
                { id: "OPT_B", html: "$\\text{Rp}400.000.000$" },
                { id: "OPT_C", html: "$\\text{Rp}500.000.000$" },
                { id: "OPT_D", html: "$\\text{Rp}600.000.000$" },
                { id: "OPT_E", html: "$\\text{Rp}700.000.000$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Trik cepat: <span class="text-red-600 font-bold">kurangkan persennya dulu</span> sebelum dikali total anggaran!</li>' +
                  "<li>Selisih persentase Pemasaran $-$ SDM $= 35\\% - 10\\% = 25\\%$.</li>" +
                  '<li>Nilai selisih $= 25\\% \\times \\text{Rp}2.000.000.000 = \\frac{1}{4} \\times 2\\text{ M} =$ <span class="text-red-600 font-bold">$\\text{Rp}500.000.000$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Total anggaran yang dikeluarkan oleh Perusahaan X pada tahun ini adalah $\\text{Rp}3.000.000.000$ ($3$ miliar rupiah), dengan alokasi persentase pada diagram berikut: Pemasaran $35\\%$, Operasional $30\\%$, Riset &amp; Pengembangan (R&amp;D) $20\\%$, dan Sumber Daya Manusia (SDM) $15\\%$.</p>" +
                svgPieNo6(15, 20, 30, 35) +
                "<p>Berapakah selisih jumlah uang yang dialokasikan untuk bagian Pemasaran dengan bagian Sumber Daya Manusia?</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}300.000.000$" },
                { id: "OPT_B", html: "$\\text{Rp}450.000.000$" },
                { id: "OPT_C", html: "$\\text{Rp}500.000.000$" },
                { id: "OPT_D", html: "$\\text{Rp}600.000.000$" },
                { id: "OPT_E", html: "$\\text{Rp}750.000.000$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Trik cepat: <span class="text-red-600 font-bold">kurangkan persennya dulu</span> sebelum dikali total anggaran!</li>' +
                  "<li>Selisih persentase Pemasaran $-$ SDM $= 35\\% - 15\\% = 20\\%$.</li>" +
                  '<li>Nilai selisih $= 20\\% \\times \\text{Rp}3.000.000.000 = \\frac{1}{5} \\times 3\\text{ M} =$ <span class="text-red-600 font-bold">$\\text{Rp}600.000.000$</span>.</li>' +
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
        // No. 7 -> W5-PU-L2-01
        {
          item_id: "W5-PU-L2-01",
          level: 2,
          topik: "Penalaran Deduktif",
          subtopik: "Silogisme & Modus Tollens",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Jika sebuah perusahaan teknologi meluncurkan produk kecerdasan buatan (AI) terbaru, maka nilai saham perusahaan tersebut akan meningkat. Jika nilai saham perusahaan meningkat, maka kesejahteraan para karyawan akan diutamakan. Saat ini, Perusahaan Teknologi X tidak mengutamakan kesejahteraan para karyawannya.</p>" +
                "<p>Simpulan yang pasti benar adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Perusahaan Teknologi X meluncurkan produk AI terbaru, tetapi gagal." },
                { id: "OPT_B", html: "Perusahaan Teknologi X tidak meluncurkan produk AI terbaru." },
                { id: "OPT_C", html: "Nilai saham Perusahaan Teknologi X tetap meningkat meskipun karyawan tidak sejahtera." },
                { id: "OPT_D", html: "Perusahaan Teknologi X sedang mengalami kerugian finansial yang besar." },
                { id: "OPT_E", html: "Karyawan Perusahaan Teknologi X akan melakukan aksi protes." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Rantai implikasi: $P \\rightarrow Q$ (luncurkan AI $\\rightarrow$ saham naik) dan $Q \\rightarrow R$ (saham naik $\\rightarrow$ sejahtera), sehingga $P \\rightarrow R$.</li>" +
                  "<li>Fakta saat ini: $\\sim R$ (tidak mengutamakan kesejahteraan karyawan).</li>" +
                  '<li>Pakai <span class="text-red-600 font-bold">Modus Tollens: $P \\rightarrow R$ dan $\\sim R \\implies \\sim P$</span> (<span class="text-red-600 font-bold">Perusahaan Teknologi X tidak meluncurkan produk AI terbaru</span>).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 8 -> W5-PU-L2-02
        {
          item_id: "W5-PU-L2-02",
          level: 2,
          topik: "Penalaran Deduktif",
          subtopik: "Silogisme Kategorial Kuantor",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 13)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Semua mahasiswa kedokteran harus lulus ujian kompetensi profesi sebelum praktik. Sebagian mahasiswa kedokteran di Universitas Y mendapatkan beasiswa penuh dari pemerintah.</p>" +
                "<p>Simpulan yang pasti benar berdasarkan kedua pernyataan tersebut adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Semua mahasiswa kedokteran di Universitas Y mendapatkan beasiswa penuh." },
                { id: "OPT_B", html: "Sebagian mahasiswa yang lulus ujian kompetensi profesi tidak mendapatkan beasiswa." },
                { id: "OPT_C", html: "Sebagian mahasiswa kedokteran di Universitas Y yang mendapat beasiswa penuh harus lulus ujian kompetensi profesi sebelum praktik." },
                { id: "OPT_D", html: "Mahasiswa kedokteran yang tidak mendapat beasiswa tidak perlu lulus ujian kompetensi." },
                { id: "OPT_E", html: "Hanya mahasiswa kedokteran di Universitas Y yang wajib lulus ujian kompetensi." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Aturan kuantor: <span class="text-red-600 font-bold">&ldquo;Semua $A$ adalah $B$&rdquo; + &ldquo;Sebagian $A$ adalah $C$&rdquo; $\\implies$ Sebagian $A$ yang bersifat $C$ pasti bersifat $B$</span>.</li>' +
                  '<li>Karena semua mahasiswa kedokteran wajib lulus UKP sebelum praktik, maka <span class="text-red-600 font-bold">sebagian mahasiswa kedokteran di Universitas Y yang mendapat beasiswa penuh harus lulus ujian kompetensi profesi sebelum praktik</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 9 -> W5-PU-L2-03
        {
          item_id: "W5-PU-L2-03",
          level: 2,
          topik: "Penalaran Induktif",
          subtopik: "Penjelasan Perubahan Kualitas",
          format: "PG_5",
          t_min: 8,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 17)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Agha adalah pemilik usaha kue rumahan yang selama ini dikenal memiliki tekstur lembut dan mengembang sempurna berkat ketelitian pada setiap tahap produksi. Seiring melonjaknya pesanan, Agha mempercepat kapasitas produksi dengan mengubah beberapa tahapan kerja. Beberapa bulan kemudian, pelanggan mengeluh tekstur kue tidak selembut dulu, kurang mengembang, dan lebih keras, padahal Agha masih memakai jenis bahan baku dan peralatan pemanggangan yang persis sama.</p>" +
                "<p>Manakah pernyataan berikut yang <strong>PALING MUNGKIN</strong> menjelaskan perubahan kualitas kue Agha tersebut?</p>",
              options: [
                { id: "OPT_A", html: "Agha mulai menggunakan kemasan yang lebih menarik untuk meningkatkan daya tarik produk." },
                { id: "OPT_B", html: "Agha menambah jumlah pegawai untuk membantu proses pengemasan kue agar cepat dikirim." },
                { id: "OPT_C", html: "Agha mengurangi waktu pengadukan adonan agar proses produksi berlangsung lebih cepat setiap hari." },
                { id: "OPT_D", html: "Agha memperluas pemasaran produknya melalui media sosial ke berbagai wilayah baru." },
                { id: "OPT_E", html: "Agha menawarkan potongan harga kepada pelanggan yang membeli kue dalam jumlah besar." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Fokus pada akar anomali: bahan baku &amp; oven sama, yang berubah hanya <span class="text-red-600 font-bold">tahapan kerja untuk mempercepat produksi</span>, sementara akibatnya berupa perubahan fisik tekstur kue (kurang mengembang/keras).</li>' +
                  "<li>Kemasan, pegawai pengemasan, pemasaran media sosial, dan diskon sama sekali tidak mengubah tekstur adonan.</li>" +
                  '<li>Hanya <span class="text-red-600 font-bold">Agha mengurangi waktu pengadukan adonan agar proses produksi berlangsung lebih cepat setiap hari</span> yang secara teknis langsung menurunkan kelembutan dan pengembangan kue.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 10 -> W5-PU-L2-04 (Bervarian A & B)
        {
          item_id: "W5-PU-L2-04",
          level: 2,
          topik: "Penalaran Kuantitatif",
          subtopik: "Laju Kerja Mesin Cetak",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 22)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah mesin cetak digital di percetakan A dapat menyelesaikan pencetakan $1.200$ brosur dalam waktu $4$ jam. Jika mesin cetak digital jenis baru di percetakan B memiliki kecepatan $1{,}5$ kali lebih cepat daripada mesin A, waktu yang dibutuhkan mesin B untuk mencetak $2.700$ brosur adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$4{,}5$ jam" },
                { id: "OPT_B", html: "$5$ jam" },
                { id: "OPT_C", html: "$5{,}5$ jam" },
                { id: "OPT_D", html: "$6$ jam" },
                { id: "OPT_E", html: "$6{,}5$ jam" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung laju mesin A: $v_A = \\frac{1.200}{4} = 300$ brosur/jam.</li>" +
                  '<li>Hitung laju mesin B: <span class="text-red-600 font-bold">$v_B = 1{,}5 \\times 300 = 450$ brosur/jam</span>.</li>' +
                  '<li>Waktu mesin B $= \\frac{2.700}{450} =$ <span class="text-red-600 font-bold">$6$ jam</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sebuah mesin cetak digital di percetakan A dapat menyelesaikan pencetakan $1.000$ brosur dalam waktu $4$ jam. Jika mesin cetak digital jenis baru di percetakan B memiliki kecepatan $1{,}6$ kali lebih cepat daripada mesin A, waktu yang dibutuhkan mesin B untuk mencetak $2.000$ brosur adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$4{,}5$ jam" },
                { id: "OPT_B", html: "$5$ jam" },
                { id: "OPT_C", html: "$5{,}5$ jam" },
                { id: "OPT_D", html: "$6$ jam" },
                { id: "OPT_E", html: "$6{,}5$ jam" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung laju mesin A: $v_A = \\frac{1.000}{4} = 250$ brosur/jam.</li>" +
                  '<li>Hitung laju mesin B: <span class="text-red-600 font-bold">$v_B = 1{,}6 \\times 250 = 400$ brosur/jam</span>.</li>' +
                  '<li>Waktu mesin B $= \\frac{2.000}{400} =$ <span class="text-red-600 font-bold">$5$ jam</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 11 -> W5-PU-L2-05 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W5-PU-L2-05",
          level: 2,
          topik: "Penalaran Kuantitatif",
          subtopik: "Pola Deret Rasio Bergantian",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 55,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 27)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Dalam rangka mengantisipasi musim kemarau, kuota debit penggunaan air (dalam $\\text{m}^3$) sebuah perumahan diatur mengikuti pola bilangan:</p>" +
                '<p class="text-center font-bold text-base tracking-wide py-1">$64,\\; 32,\\; 48,\\; 24,\\; 36,\\; 18,\\; x$</p>' +
                "<p>Berapakah batas kuota penggunaan air pada minggu berikutnya? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("27"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek operasi antar-suku: $64 \\xrightarrow{\\div 2} 32 \\xrightarrow{\\times 1{,}5} 48 \\xrightarrow{\\div 2} 24 \\xrightarrow{\\times 1{,}5} 36 \\xrightarrow{\\div 2} 18$.</li>" +
                  '<li>Pola bergantiannya adalah <span class="text-red-600 font-bold">$\\div 2$ lalu $\\times \\frac{3}{2}$ ($1{,}5$)</span>.</li>' +
                  '<li>Langkah berikutnya adalah $\\times 1{,}5$: $x = 18 \\times 1{,}5 =$ <span class="text-red-600 font-bold">$27$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Dalam rangka mengantisipasi musim kemarau, kuota debit penggunaan air (dalam $\\text{m}^3$) sebuah perumahan diatur mengikuti pola bilangan:</p>" +
                '<p class="text-center font-bold text-base tracking-wide py-1">$128,\\; 64,\\; 96,\\; 48,\\; 72,\\; 36,\\; x$</p>' +
                "<p>Berapakah batas kuota penggunaan air pada minggu berikutnya? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("54"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek operasi antar-suku: $128 \\xrightarrow{\\div 2} 64 \\xrightarrow{\\times 1{,}5} 96 \\xrightarrow{\\div 2} 48 \\xrightarrow{\\times 1{,}5} 72 \\xrightarrow{\\div 2} 36$.</li>" +
                  '<li>Pola bergantiannya adalah <span class="text-red-600 font-bold">$\\div 2$ lalu $\\times \\frac{3}{2}$ ($1{,}5$)</span>.</li>' +
                  '<li>Langkah berikutnya adalah $\\times 1{,}5$: $x = 36 \\times 1{,}5 =$ <span class="text-red-600 font-bold">$54$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 12 -> W5-PU-L2-06 (Bervarian A & B, shuffle: false)
        {
          item_id: "W5-PU-L2-06",
          level: 2,
          topik: "Penalaran Kuantitatif",
          subtopik: "Perbandingan Persentase Keuntungan",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 24)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Berikut adalah tabel harga beli dan harga jual per kilogram dari tiga komoditas buah di sebuah toko:</p>" +
                buahTableNo12([
                  ["Apel", "Rp20.000", "Rp26.000"],
                  ["Jeruk", "Rp15.000", "Rp21.000"],
                  ["Mangga", "Rp12.000", "Rp16.000"]
                ]) +
                "<p>Komoditas manakah yang memberikan persentase keuntungan paling besar bagi toko tersebut?</p>",
              options: [
                { id: "OPT_A", html: "Apel saja" },
                { id: "OPT_B", html: "Jeruk saja" },
                { id: "OPT_C", html: "Mangga saja" },
                { id: "OPT_D", html: "Apel dan Jeruk memiliki persentase keuntungan sama besar" },
                { id: "OPT_E", html: "Ketiganya memiliki persentase keuntungan sama besar" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat rumus persen untung: <span class="text-red-600 font-bold">$\\%\\text{ Untung} = \\frac{\\text{Harga Jual} - \\text{Harga Beli}}{\\text{Harga Beli}} \\times 100\\%$</span>.</li>' +
                  '<li>Hitung ketiganya: Apel $= \\frac{6.000}{20.000} = 30\\%$; <span class="text-red-600 font-bold">Jeruk $= \\frac{6.000}{15.000} = 40\\%$</span>; Mangga $= \\frac{4.000}{12.000} = \\frac{1}{3} \\approx 33{,}3\\%$.</li>' +
                  '<li>Persentase keuntungan terbesar adalah <span class="text-red-600 font-bold">Jeruk saja (Opsi B)</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Berikut adalah tabel harga beli dan harga jual per kilogram dari tiga komoditas buah di sebuah toko:</p>" +
                buahTableNo12([
                  ["Apel", "Rp25.000", "Rp35.000"],
                  ["Jeruk", "Rp20.000", "Rp26.000"],
                  ["Mangga", "Rp16.000", "Rp20.000"]
                ]) +
                "<p>Komoditas manakah yang memberikan persentase keuntungan paling besar bagi toko tersebut?</p>",
              options: [
                { id: "OPT_A", html: "Apel saja" },
                { id: "OPT_B", html: "Jeruk saja" },
                { id: "OPT_C", html: "Mangga saja" },
                { id: "OPT_D", html: "Apel dan Jeruk memiliki persentase keuntungan sama besar" },
                { id: "OPT_E", html: "Ketiganya memiliki persentase keuntungan sama besar" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat rumus persen untung: <span class="text-red-600 font-bold">$\\%\\text{ Untung} = \\frac{\\text{Harga Jual} - \\text{Harga Beli}}{\\text{Harga Beli}} \\times 100\\%$</span>.</li>' +
                  '<li>Hitung ketiganya: <span class="text-red-600 font-bold">Apel $= \\frac{10.000}{25.000} = 40\\%$</span>; Jeruk $= \\frac{6.000}{20.000} = 30\\%$; Mangga $= \\frac{4.000}{16.000} = 25\\%$.</li>' +
                  '<li>Persentase keuntungan terbesar adalah <span class="text-red-600 font-bold">Apel saja (Opsi A)</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 3 — STANDAR MENENGAH UTBK / SOAL ACUAN UTAMA TO-5 (No. 13 s.d. No. 18)
      ====================================================================== */
      3: [
        // No. 13 -> W5-PU-L3-01
        {
          item_id: "W5-PU-L3-01",
          level: 3,
          topik: "Penalaran Deduktif",
          subtopik: "Modus Tollens & De Morgan",
          format: "PG_5",
          t_min: 10,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Jika memiliki Indeks Prestasi Kumulatif (IPK) minimal $3{,}50$ dan lulus tepat waktu, maka mahasiswa meraih predikat <em>cumlaude</em>. Siswanto tidak meraih predikat <em>cumlaude</em>, padahal ia lulus tepat waktu.</p>" +
                "<p>Kesimpulan yang sah berdasarkan pernyataan di atas adalah ...</p>",
              options: [
                { id: "OPT_A", html: "Siswanto memiliki indeks prestasi minimal 3,50 dan tidak lulus tepat waktu." },
                { id: "OPT_B", html: "Siswanto tidak memiliki indeks prestasi minimal 3,50 dan tidak lulus tepat waktu." },
                { id: "OPT_C", html: "Siswanto memiliki indeks prestasi di bawah 3,50." },
                { id: "OPT_D", html: "Indeks prestasi Siswanto minimal 3,50, namun ia malas." },
                { id: "OPT_E", html: "Indeks prestasi Siswanto minimal 3,50 atau ia malas." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Simbolkan premis: $(P \\land Q) \\rightarrow R$ ($P$: $\\text{IPK} \\ge 3{,}50$, $Q$: lulus tepat waktu, $R$: <em>cumlaude</em>).</li>" +
                  '<li>Karena $\\sim R$ (tidak <em>cumlaude</em>), dengan Modus Tollens + De Morgan didapat: <span class="text-red-600 font-bold">$\\sim(P \\land Q) \\equiv \\sim P \\lor \\sim Q$</span>.</li>' +
                  '<li>Fakta tambahan: ia lulus tepat waktu ($Q$ benar, jadi $\\sim Q$ salah!). Maka wajib <span class="text-red-600 font-bold">$\\sim P$, yaitu Siswanto memiliki indeks prestasi di bawah $3{,}50$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 14 -> W5-PU-L3-02
        {
          item_id: "W5-PU-L3-02",
          level: 3,
          topik: "Penalaran Induktif",
          subtopik: "Memperlemah Klaim Kausal",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 2)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah penelitian kesehatan di Kota X menunjukkan bahwa anak-anak yang mengonsumsi sarapan bergizi tinggi secara rutin memiliki nilai rata-rata ujian matematika $17\\%$ lebih tinggi daripada anak-anak yang sering melewatkan sarapan. Peneliti menyimpulkan bahwa sarapan bergizi tinggi secara langsung meningkatkan kemampuan kognitif dan prestasi matematika anak sekolah dasar.</p>" +
                "<p>Pernyataan manakah yang <strong>paling memperlemah</strong> kesimpulan peneliti tersebut?</p>",
              options: [
                { id: "OPT_A", html: "Sebagian besar anak yang tidak sarapan tetap memiliki prestasi tinggi di pelajaran bahasa dan seni." },
                { id: "OPT_B", html: "Anak-anak yang rutin sarapan bergizi tinggi juga mendapatkan bimbingan belajar tambahan intensif di luar jam sekolah." },
                { id: "OPT_C", html: "Menu sarapan bergizi tinggi di Kota X umumnya berbiaya mahal dan sulit dijangkau keluarga prasejahtera." },
                { id: "OPT_D", html: "Nilai ujian matematika anak-anak di Kota X meningkat setiap tahunnya tanpa dipengaruhi jenis makanan." },
                { id: "OPT_E", html: "Banyak guru matematika di Kota X menggunakan metode mengajar baru yang sangat interaktif tahun ini." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Trik memperlemah kesimpulan sebab-akibat: cari <span class="text-red-600 font-bold">penyebab alternatif / variabel pengganggu (<em>confounding factor</em>)</span> yang menempel khusus pada kelompok yang tinggi nilainya!</li>' +
                  '<li>Pernyataan bahwa <span class="text-red-600 font-bold">anak-anak yang rutin sarapan bergizi tinggi juga mendapatkan bimbingan belajar tambahan intensif di luar jam sekolah</span> menunjukkan kenaikan nilai $17\\%$ sangat mungkin berasal dari bimbel, bukan langsung dari sarapan.</li>' +
                  "<li>Faktor metode guru yang interaktif memengaruhi semua anak secara merata, jadi tidak menjelaskan selisih antarkelompok.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 15 -> W5-PU-L3-03
        {
          item_id: "W5-PU-L3-03",
          level: 3,
          topik: "Penalaran Induktif",
          subtopik: "Memperkuat Klaim Kebijakan",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Penggunaan pestisida organik berbasis ekstrak daun pepaya di Desa Hota berhasil menurunkan populasi hama ulat grayak hingga $45\\%$ dalam waktu tiga bulan. Kepala desa mengklaim bahwa beralih sepenuhnya ke pestisida organik adalah solusi terbaik untuk menjaga stabilitas hasil panen padi di desa tersebut sekaligus melestarikan lingkungan.</p>" +
                "<p>Pernyataan manakah yang <strong>paling memperkuat</strong> klaim kepala desa di atas?</p>",
              options: [
                { id: "OPT_A", html: "Pestisida organik berbasis daun pepaya memiliki harga produksi yang jauh lebih murah daripada pestisida kimia." },
                { id: "OPT_B", html: "Desa tetangga yang menggunakan pestisida kimia mengalami gagal panen akibat hama yang menjadi kebal zat kimia." },
                { id: "OPT_C", html: "Penelitian laboratorium menunjukkan bahwa kandungan aktif daun pepaya tidak merusak unsur hara tanah dan mikroorganisme penyubur padi." },
                { id: "OPT_D", html: "Mayoritas petani di Desa Hota sudah memiliki keterampilan mandiri untuk membuat pestisida organik sendiri." },
                { id: "OPT_E", html: "Populasi ulat grayak di Desa Hota biasanya memuncak pada bulan-bulan tertentu saat musim hujan tiba." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek dua bagian klaim kepala desa: (1) menjaga stabilitas hasil panen padi (sudah didukung data turun hama $45\\%$), dan (2) <span class="text-red-600 font-bold">melestarikan lingkungan</span> (belum ada buktinya di teks!).</li>' +
                  '<li>Bukti ilmiah paling kuat yang menjawab keduanya sekaligus adalah <span class="text-red-600 font-bold">Penelitian laboratorium menunjukkan bahwa kandungan aktif daun pepaya tidak merusak unsur hara tanah dan mikroorganisme penyubur padi</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 16 -> W5-PU-L3-04
        {
          item_id: "W5-PU-L3-04",
          level: 3,
          topik: "Penalaran Induktif",
          subtopik: "Mengidentifikasi Asumsi Argumen",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Toko &ldquo;Sinar Intan&rdquo; mencatat bahwa penjualan produk makanan organik siap saji meningkat sebesar $50\\%$ setelah mereka memindahkannya ke rak bagian depan toko yang paling dekat dengan pintu masuk. Manajer toko menyimpulkan bahwa penempatan produk di area strategis adalah faktor utama yang memicu minat beli konsumen terhadap makanan sehat.</p>" +
                "<p>Manakah yang merupakan <strong>asumsi</strong> yang mendasari kesimpulan manajer toko tersebut?</p>",
              options: [
                { id: "OPT_A", html: "Konsumen yang datang ke toko Sinar Intan awalnya tidak berniat membeli makanan organik siap saji." },
                { id: "OPT_B", html: "Tidak ada program promosi harga atau diskon besar-besaran untuk makanan organik yang berjalan bersamaan dengan pemindahan rak." },
                { id: "OPT_C", html: "Toko pesaing di sekitar area tersebut tidak menjual produk makanan organik siap saji sejenis." },
                { id: "OPT_D", html: "Rak di bagian belakang toko sekarang digunakan untuk memajang produk yang kurang laku." },
                { id: "OPT_E", html: "Sebagian besar pembeli di toko Sinar Intan adalah masyarakat kelas menengah ke atas yang peduli kesehatan." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Trik mencari asumsi wajib pada argumen sebab-akibat: hal apa yang <span class="text-red-600 font-bold">HARUS benar</span> agar kesimpulan &ldquo;faktor utamanya adalah pemindahan rak&rdquo; tidak runtuh?</li>' +
                  '<li>Jika pada waktu yang sama ada diskon besar-besaran, klaim manajer langsung gugur. Jadi manajer pasti mengasumsikan <span class="text-red-600 font-bold">Tidak ada program promosi harga atau diskon besar-besaran untuk makanan organik yang berjalan bersamaan dengan pemindahan rak</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 17 -> W5-PU-L3-05 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W5-PU-L3-05",
          level: 3,
          topik: "Penalaran Kuantitatif",
          subtopik: "Persentase Populasi Gabungan",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 65,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 23)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Di sebuah kelas, $60\\%$ dari total siswa adalah siswa perempuan. Jika $25\\%$ dari siswa perempuan mengenakan kacamata, dan $50\\%$ dari siswa laki-laki mengenakan kacamata, berapa persen dari seluruh siswa di kelas tersebut yang <strong>tidak mengenakan kacamata</strong>? <em>(Ketik hanya bilangan bulat tanpa tanda %)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("65"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Misalkan total siswa $= 100$ orang $\\implies$ perempuan $= 60$ orang, laki-laki $= 40$ orang.</li>" +
                  "<li>Perempuan tidak berkacamata $= 75\\% \\times 60 = 45$ orang.</li>" +
                  "<li>Laki-laki tidak berkacamata $= 50\\% \\times 40 = 20$ orang.</li>" +
                  '<li>Total tidak berkacamata $= 45 + 20 =$ <span class="text-red-600 font-bold">$65$</span> ($65\\%$).</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Di sebuah kelas, $50\\%$ dari total siswa adalah siswa perempuan. Jika $20\\%$ dari siswa perempuan mengenakan kacamata, dan $40\\%$ dari siswa laki-laki mengenakan kacamata, berapa persen dari seluruh siswa di kelas tersebut yang <strong>tidak mengenakan kacamata</strong>? <em>(Ketik hanya bilangan bulat tanpa tanda %)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("70"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Misalkan total siswa $= 100$ orang $\\implies$ perempuan $= 50$ orang, laki-laki $= 50$ orang.</li>" +
                  "<li>Perempuan tidak berkacamata $= 80\\% \\times 50 = 40$ orang.</li>" +
                  "<li>Laki-laki tidak berkacamata $= 60\\% \\times 50 = 30$ orang.</li>" +
                  '<li>Total tidak berkacamata $= 40 + 30 =$ <span class="text-red-600 font-bold">$70$</span> ($70\\%$).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 18 -> W5-PU-L3-06 (Bervarian A & B + INLINE SVG Bar Chart)
        {
          item_id: "W5-PU-L3-06",
          level: 3,
          topik: "Penalaran Kuantitatif",
          subtopik: "Interpretasi Grafik Batang Harga",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 29)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan diagram batang rata-rata harga cabai merah per kilogram (dalam ribuan rupiah) selama Januari hingga Mei berikut!</p>" +
                svgBarNo18([40, 50, 45, 60, 55]) +
                "<p>Manakah pernyataan yang <strong>paling akurat</strong> berdasarkan grafik di atas?</p>",
              options: [
                { id: "OPT_A", html: "Harga cabai merah selalu mengalami kenaikan dari bulan ke bulan." },
                { id: "OPT_B", html: "Penurunan harga tertinggi dalam rupiah terjadi pada periode Februari ke Maret saja." },
                { id: "OPT_C", html: "Persentase kenaikan harga terbesar terjadi pada periode Januari ke Februari." },
                { id: "OPT_D", html: "Persentase kenaikan harga dari Maret ke April adalah sebesar 33,33%." },
                { id: "OPT_E", html: "Rata-rata harga cabai merah selama lima bulan tersebut adalah Rp55.000." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Uji tiap pernyataan: &ldquo;selalu naik&rdquo; salah (ada penurunan di Mar &amp; Mei); &ldquo;penurunan tertinggi Feb$\\rightarrow$Mar saja&rdquo; salah (Feb$\\rightarrow$Mar dan Apr$\\rightarrow$Mei sama-sama turun $5\\text{K}$); rata-rata $= \\frac{40 + 50 + 45 + 60 + 55}{5} = 50\\text{K}$ (bukan $55\\text{K}$).</li>" +
                  '<li>Bandingkan persentase kenaikan: Jan$\\rightarrow$Feb $= \\frac{10}{40} = 25\\%$, sedangkan <span class="text-red-600 font-bold">Mar$\\rightarrow$Apr $= \\frac{60 - 45}{45} = \\frac{15}{45} = \\frac{1}{3} = 33{,}33\\%$</span> (terbesar!).</li>' +
                  '<li>Maka pernyataan paling akurat adalah <span class="text-red-600 font-bold">Persentase kenaikan harga dari Maret ke April adalah sebesar 33,33%</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Perhatikan diagram batang rata-rata harga cabai merah per kilogram (dalam ribuan rupiah) selama Januari hingga Mei berikut!</p>" +
                svgBarNo18([50, 60, 40, 50, 45]) +
                "<p>Manakah pernyataan yang <strong>paling akurat</strong> berdasarkan grafik di atas?</p>",
              options: [
                { id: "OPT_A", html: "Harga cabai merah selalu mengalami kenaikan dari bulan ke bulan." },
                { id: "OPT_B", html: "Penurunan harga tertinggi dalam rupiah terjadi pada periode April ke Mei." },
                { id: "OPT_C", html: "Persentase kenaikan harga terbesar terjadi pada periode Januari ke Februari." },
                { id: "OPT_D", html: "Persentase kenaikan harga dari Maret ke April adalah sebesar 25%." },
                { id: "OPT_E", html: "Rata-rata harga cabai merah selama lima bulan tersebut adalah Rp50.000." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Uji tiap pernyataan: &ldquo;selalu naik&rdquo; salah (turun di Mar &amp; Mei); penurunan Apr$\\rightarrow$Mei hanya $5\\text{K}$ (lebih kecil dari Feb$\\rightarrow$Mar sebesar $20\\text{K}$); rata-rata $= \\frac{50 + 60 + 40 + 50 + 45}{5} = 49\\text{K}$ (bukan $50\\text{K}$).</li>" +
                  '<li>Bandingkan persentase kenaikan: Jan$\\rightarrow$Feb $= \\frac{10}{50} = 20\\%$, sedangkan <span class="text-red-600 font-bold">Mar$\\rightarrow$Apr $= \\frac{50 - 40}{40} = \\frac{10}{40} = 25\\%$</span> (terbesar!).</li>' +
                  '<li>Maka pernyataan paling akurat adalah <span class="text-red-600 font-bold">Persentase kenaikan harga dari Maret ke April adalah sebesar 25%</span>.</li>' +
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
        // No. 19 -> W5-PU-L4-01
        {
          item_id: "W5-PU-L4-01",
          level: 4,
          topik: "Penalaran Deduktif",
          subtopik: "Silogisme Disjunktif Kompleks",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 14)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Dinas Pendidikan Kota M berjanji, jika kampus-kampus di Kota M berhasil mengembangkan riset inovatif sesuai standar internasional, kampus-kampus tersebut akan mendapatkan dana penelitian atau fasilitas laboratorium. Selain itu, Dinas Pendidikan juga menyatakan bahwa jika kampus sudah mendapatkan dana penelitian atau fasilitas laboratorium, kampus tersebut akan dikategorikan sebagai kampus unggulan sehingga berpeluang menjadi kampus percontohan.</p>" +
                "<p>Berdasarkan pernyataan Dinas Pendidikan Kota M, apa kesimpulan yang <strong>PALING TEPAT</strong>?</p>",
              options: [
                { id: "OPT_A", html: "Kampus bisa menjadi percontohan meskipun tidak pernah mendapat dana penelitian atau fasilitas laboratorium." },
                { id: "OPT_B", html: "Kampus yang tidak mendapat dana penelitian tidak bisa dikategorikan sebagai kampus unggulan." },
                { id: "OPT_C", html: "Jika kampus menggunakan fasilitas laboratorium, kampus tersebut berhasil mengembangkan riset inovatif." },
                { id: "OPT_D", html: "Jika berhasil mengembangkan riset inovatif sesuai standar internasional, kampus tersebut dikelompokkan sebagai kampus unggulan." },
                { id: "OPT_E", html: "Kampus yang bukan kampus unggulan tidak menjalankan program penelitian berbasis teknologi." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Bentuk premis: $P \\rightarrow (Q \\lor R)$ (riset standar internasional $\\rightarrow$ dana atau lab) dan $(Q \\lor R) \\rightarrow S$ (dana atau lab $\\rightarrow$ kampus unggulan).</li>" +
                  '<li>Silogisme hipotesis langsung memberi: <span class="text-red-600 font-bold">$P \\rightarrow S$</span> (<span class="text-red-600 font-bold">Jika berhasil mengembangkan riset inovatif sesuai standar internasional, kampus tersebut dikelompokkan sebagai kampus unggulan</span>).</li>' +
                  "<li>Awas jebakan: kalau tidak dapat dana penelitian, kampus tetap bisa jadi unggulan lewat fasilitas laboratorium (karena hubungannya &ldquo;atau&rdquo;).</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 20 -> W5-PU-L4-02
        {
          item_id: "W5-PU-L4-02",
          level: 4,
          topik: "Penalaran Induktif",
          subtopik: "Mengidentifikasi Informasi Tidak Relevan",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 5)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah survei terhadap $1.500$ pekerja kantoran menunjukkan bahwa mereka yang berolahraga minimal $3$ kali seminggu memiliki tingkat absensi sakit $40\\%$ lebih rendah daripada mereka yang jarang berolahraga. Peneliti menyimpulkan bahwa olahraga teratur memperkuat sistem imun pekerja dari penyakit menular musiman seperti flu.</p>" +
                "<p>Pernyataan manakah yang <strong>TIDAK RELEVAN</strong> (tidak memperkuat maupun memperlemah) dalam mengevaluasi kebenaran kesimpulan peneliti di atas?</p>",
              options: [
                { id: "OPT_A", html: "Pekerja yang rutin berolahraga cenderung memiliki pola makan bersih dan waktu tidur yang cukup." },
                { id: "OPT_B", html: "Perusahaan tempat para pekerja tersebut bernaung menyediakan fasilitas pusat kebugaran gratis di kantor." },
                { id: "OPT_C", html: "Jenis olahraga yang paling banyak diminati oleh responden survei adalah lari santai dan bersepeda." },
                { id: "OPT_D", html: "Flu musiman merupakan penyebab nomor satu absensi sakit pekerja kantoran di kota tersebut." },
                { id: "OPT_E", html: "Pekerja yang jarang berolahraga mengaku sering mengalami stres kerja yang menurunkan imunitas tubuh." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cek peran tiap pernyataan terhadap kesimpulan &ldquo;olahraga memperkuat imun dari flu&rdquo;: pola makan/tidur &amp; stres kerja = memperlemah (faktor pengganggu); flu sebagai penyebab nomor satu absensi = memperkuat; fasilitas kebugaran kantor = konteks sampel.</li>" +
                  '<li>Sekadar informasi jenis olahraga favorit (<span class="text-red-600 font-bold">Jenis olahraga yang paling banyak diminati oleh responden survei adalah lari santai dan bersepeda</span>) sama sekali tidak mengubah benar/salahnya hubungan olahraga dengan sistem imun.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 21 -> W5-PU-L4-03
        {
          item_id: "W5-PU-L4-03",
          level: 4,
          topik: "Penalaran Induktif",
          subtopik: "Simpulan Paling Didukung Argumen",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Seseorang sering kali melafalkan suatu kata dengan cara yang berbeda ketika diminta membacakan teks tertulis dengan lantang dibandingkan saat berbicara secara spontan. Perbedaan pelafalan ini dapat menimbulkan masalah bagi para pengembang komputer pengenal suara (<em>speech recognition</em>). Biasanya, para pengembang &ldquo;melatih&rdquo; komputer tersebut menggunakan sampel rekaman teks tertulis yang dibacakan oleh calon pengguna komputer itu nantinya.</p>" +
                "<p>Manakah pernyataan berikut yang, jika benar, <strong>PALING DIDUKUNG</strong> oleh argumen di atas?</p>",
              options: [
                { id: "OPT_A", html: "Mustahil bagi pengembang untuk mengembangkan komputer yang mampu menerjemahkan ucapan spontan." },
                { id: "OPT_B", html: "Komputer yang sudah &ldquo;dilatih&rdquo; pasti mengenali ucapan spontan dengan sempurna dari orang yang sampel suaranya dipakai." },
                { id: "OPT_C", html: "Pengembang komputer menggunakan teknologi yang lebih canggih khusus untuk merekam ucapan spontan." },
                { id: "OPT_D", html: "Komputer memiliki risiko ketidakakuratan lebih tinggi saat mengenali ucapan spontan dibandingkan saat mengenali ucapan yang dibacakan dari teks." },
                { id: "OPT_E", html: "Ketika membaca teks tertulis, orang-orang berlogat berbeda akan melafalkan kata yang sama secara identik." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Sambungkan dua fakta argumen: (1) <span class="text-red-600 font-bold">pelafalan saat membaca teks berbeda dengan saat bicara spontan</span>, dan (2) <span class="text-red-600 font-bold">komputer hanya dilatih memakai rekaman membaca teks</span>.</li>' +
                  '<li>Akibat logisnya: <span class="text-red-600 font-bold">Komputer memiliki risiko ketidakakuratan lebih tinggi saat mengenali ucapan spontan dibandingkan saat mengenali ucapan yang dibacakan dari teks</span>.</li>' +
                  "<li>Singkirkan opsi berklaim ekstrem seperti &ldquo;mustahil&rdquo; atau &ldquo;pasti sempurna&rdquo;.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 22 -> W5-PU-L4-04 (PGK_TABEL Memperkuat/Memperlemah)
        {
          item_id: "W5-PU-L4-04",
          level: 4,
          topik: "Penalaran Induktif",
          subtopik: "Evaluasi Memperkuat vs Memperlemah",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-5 Prosus Inten (PU No. 2 & No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah jaringan kafe mengklaim bahwa memutar musik instrumental berirama pelan merupakan penyebab utama naiknya rata-rata nilai transaksi per pelanggan sebesar $25\\%$ pada bulan lalu.</p>" +
                "<p>Tentukan apakah setiap temuan berikut <strong>MEMPERKUAT</strong> atau <strong>MEMPERLEMAH</strong> klaim kafe tersebut!</p>",
              colLabels: ["Memperkuat", "Memperlemah"],
              colCodes: ["K", "L"],
              rows: [
                {
                  id: "R1",
                  html: "Cabang kafe lain di kota yang sama yang tidak memutar musik instrumental tidak mengalami kenaikan nilai transaksi pada bulan yang sama."
                },
                {
                  id: "R2",
                  html: "Pada bulan lalu, kafe tersebut juga meluncurkan paket menu sarapan premium yang harganya 40% lebih mahal daripada menu lama."
                },
                {
                  id: "R3",
                  html: "Survei pelanggan menunjukkan musik pelan membuat pengunjung betah duduk lebih lama sehingga memesan minuman dan camilan tambahan."
                },
                {
                  id: "R4",
                  html: "Kenaikan nilai transaksi sebesar 25% hanya terjadi pada pesanan daring (<em>online delivery</em>) yang pembelinya tidak pernah mendengarkan musik di kafe."
                }
              ],
              ansB64: _e("1K-2L-3K-4L"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Memperkuat</span>):</strong> Cabang pembanding tanpa musik tidak naik transaksinya $\\rightarrow$ mendukung efek musik.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Memperlemah</span>):</strong> Menu baru lebih mahal $40\\%$ adalah penyebab alternatif naiknya nilai transaksi.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Memperkuat</span>):</strong> Menjelaskan mekanisme logis mengapa musik pelan menaikkan transaksi.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Memperlemah</span>):</strong> Jika kenaikan cuma dari pesanan daring (tidak dengar musik), klaim musik pelan langsung runtuh!</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 23 -> W5-PU-L4-05 (Bervarian A & B)
        {
          item_id: "W5-PU-L4-05",
          level: 4,
          topik: "Penalaran Kuantitatif",
          subtopik: "Persentase Pecahan Bertingkat",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 25)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sebanyak $0{,}25$ bagian dari $45\\%$ penduduk Desa Vespertine adalah warga lulusan S1 dengan jumlah $135$ orang, dan dari jumlah tersebut $\\dfrac{2}{5}$-nya adalah perempuan. Berapakah persentase warga Desa Vespertine yang merupakan warga perempuan lulusan S1?</p>",
              options: [
                { id: "OPT_A", html: "$3{,}0\\%$" },
                { id: "OPT_B", html: "$4{,}0\\%$" },
                { id: "OPT_C", html: "$4{,}5\\%$" },
                { id: "OPT_D", html: "$5{,}0\\%$" },
                { id: "OPT_E", html: "$6{,}0\\%$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Awas angka distraktor! Karena yang ditanya persentase (bukan jumlah orang), <span class="text-red-600 font-bold">angka $135$ orang sebenarnya tidak perlu dihitung</span>!</li>' +
                  '<li>Langsung kalikan proporsinya: $0{,}25 \\times 45\\% \\times \\frac{2}{5} = \\frac{1}{4} \\times 45\\% \\times \\frac{2}{5} = \\frac{1}{10} \\times 45\\% =$ <span class="text-red-600 font-bold">$4{,}5\\%$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sebanyak $0{,}20$ bagian dari $50\\%$ penduduk Desa Harmoni adalah warga lulusan S1 dengan jumlah $180$ orang, dan dari jumlah tersebut $\\dfrac{3}{5}$-nya adalah perempuan. Berapakah persentase warga Desa Harmoni yang merupakan warga perempuan lulusan S1?</p>",
              options: [
                { id: "OPT_A", html: "$3{,}0\\%$" },
                { id: "OPT_B", html: "$4{,}0\\%$" },
                { id: "OPT_C", html: "$4{,}5\\%$" },
                { id: "OPT_D", html: "$5{,}0\\%$" },
                { id: "OPT_E", html: "$6{,}0\\%$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Awas angka distraktor! Karena yang ditanya persentase (bukan jumlah orang), <span class="text-red-600 font-bold">angka $180$ orang sebenarnya tidak perlu dihitung</span>!</li>' +
                  '<li>Langsung kalikan proporsinya: $0{,}20 \\times 50\\% \\times \\frac{3}{5} = 10\\% \\times \\frac{3}{5} =$ <span class="text-red-600 font-bold">$6{,}0\\%$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 24 -> W5-PU-L4-06 (Bervarian A & B — Kecukupan Data, shuffle: false)
        {
          item_id: "W5-PU-L4-06",
          level: 4,
          topik: "Penalaran Kuantitatif",
          subtopik: "Kecukupan Data Volume & Debit",
          format: "PG_5",
          t_min: 10,
          t_soft: 80,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 21)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Terdapat tiga wadah, $A$, $B$, dan $C$, yang memiliki kapasitas berbeda-beda dan diisi air dari keran berdebit tetap. Diketahui volume $A$ adalah $20\\%$ lebih besar daripada volume $B$.</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) Wadah $B$ terisi penuh air dengan waktu $25\\%$ lebih cepat dibandingkan wadah $C$.</li>" +
                  "<li>(2) Wadah $B$ memiliki volume $20\\text{ liter}$ lebih kecil dibandingkan wadah $C$.</li>" +
                "</ol>" +
                "<p>Pilihlah informasi yang dapat digunakan untuk menjawab pertanyaan: <em>&ldquo;Apakah volume $A$ lebih besar daripada volume $C$?&rdquo;</em></p>",
              options: [
                { id: "OPT_A", html: "Cukup (1)." },
                { id: "OPT_B", html: "Cukup (2)." },
                { id: "OPT_C", html: "Dibutuhkan (1) dan (2)." },
                { id: "OPT_D", html: "(1) saja atau (2) saja." },
                { id: "OPT_E", html: "Kedua pernyataan tidak cukup." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Modal awal: $V_A = 1{,}2V_B$. Karena debit tetap, <span class="text-red-600 font-bold">volume berbanding lurus dengan waktu isi ($V \\propto t$)</span>.</li>' +
                  '<li><strong>Uji (1) SAJA:</strong> Waktu $B$ $25\\%$ lebih cepat $\\implies t_B = 0{,}75t_C \\implies V_B = 0{,}75V_C$. Maka $V_A = 1{,}2(0{,}75V_C) = 0{,}9V_C &lt; V_C$ (<span class="text-red-600 font-bold">PASTI TIDAK $\\rightarrow$ CUKUP!</span>).</li>' +
                  '<li><strong>Uji (2) SAJA:</strong> $V_B = V_C - 20 \\implies V_A = 1{,}2V_C - 24$. Jika $V_C = 100 \\rightarrow V_A = 96 &lt; 100$; jika $V_C = 200 \\rightarrow V_A = 216 &gt; 200$ (berubah-ubah $\\rightarrow$ TIDAK CUKUP). Jawaban: <span class="text-red-600 font-bold">Cukup (1) (Opsi A)</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Terdapat tiga wadah, $A$, $B$, dan $C$, yang memiliki kapasitas berbeda-beda dan diisi air dari keran berdebit tetap. Diketahui volume $A$ adalah $25\\%$ lebih besar daripada volume $B$.</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) Wadah $B$ terisi penuh air dengan waktu $20\\%$ lebih cepat dibandingkan wadah $C$.</li>" +
                  "<li>(2) Wadah $B$ memiliki volume $15\\text{ liter}$ lebih kecil dibandingkan wadah $C$.</li>" +
                "</ol>" +
                "<p>Pilihlah informasi yang dapat digunakan untuk menjawab pertanyaan: <em>&ldquo;Apakah volume $A$ lebih besar daripada volume $C$?&rdquo;</em></p>",
              options: [
                { id: "OPT_A", html: "Cukup (1)." },
                { id: "OPT_B", html: "Cukup (2)." },
                { id: "OPT_C", html: "Dibutuhkan (1) dan (2)." },
                { id: "OPT_D", html: "(1) saja atau (2) saja." },
                { id: "OPT_E", html: "Kedua pernyataan tidak cukup." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Modal awal: $V_A = 1{,}25V_B$. Karena debit tetap, <span class="text-red-600 font-bold">volume berbanding lurus dengan waktu isi ($V \\propto t$)</span>.</li>' +
                  '<li><strong>Uji (1) SAJA:</strong> Waktu $B$ $20\\%$ lebih cepat $\\implies t_B = 0{,}8t_C \\implies V_B = 0{,}8V_C$. Maka $V_A = 1{,}25(0{,}8V_C) = V_C$ (<span class="text-red-600 font-bold">PASTI TIDAK lebih besar $\\rightarrow$ CUKUP!</span>).</li>' +
                  '<li><strong>Uji (2) SAJA:</strong> $V_B = V_C - 15 \\implies V_A = 1{,}25V_C - 18{,}75$. Jika $V_C = 50 \\rightarrow V_A = 43{,}75 &lt; 50$; jika $V_C = 100 \\rightarrow V_A = 106{,}25 &gt; 100$ (berubah-ubah $\\rightarrow$ TIDAK CUKUP). Jawaban: <span class="text-red-600 font-bold">Cukup (1) (Opsi A)</span>.</li>' +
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
        // No. 25 -> W5-PU-L5-01
        {
          item_id: "W5-PU-L5-01",
          level: 5,
          topik: "Penalaran Deduktif",
          subtopik: "Rantai Implikasi Ganda & De Morgan",
          format: "PG_5",
          t_min: 10,
          t_soft: 90,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kurator festival musik menetapkan aturan berikut:</p>" +
                '<ul class="list-disc pl-5 space-y-1 my-2">' +
                  "<li>Jika Kelela tidak merilis singel baru, maka PinkPantheress akan menyiapkan remix lagu Kelela sehingga keduanya tampil bersama di panggung utama.</li>" +
                  "<li>Jika Tinashe menyiapkan aransemen UK garage, maka Rochelle Jordan akan mengisi vokal tamunya.</li>" +
                  "<li>Jika Rochelle Jordan mengisi vokal tamu, maka keduanya akan merilis album mini kolaborasi.</li>" +
                  "<li>Jika PinkPantheress dan Kelela tampil bersama di panggung utama atau Tinashe dan Rochelle Jordan merilis album mini kolaborasi, maka jadwal penampilan mereka akan berurutan.</li>" +
                "</ul>" +
                "<p>Hingga hari pelaksanaan festival tiba, ternyata jadwal penampilan keempat artis tersebut <strong>tidak berurutan</strong>.</p>" +
                "<p>Manakah simpulan berikut yang <strong>PASTI BENAR</strong>?</p>",
              options: [
                { id: "OPT_A", html: "Kelela tidak merilis singel baru dan Tinashe menyiapkan aransemen UK garage." },
                { id: "OPT_B", html: "Kelela merilis singel baru, tetapi Tinashe menyiapkan aransemen UK garage." },
                { id: "OPT_C", html: "Kelela merilis singel baru dan Tinashe tidak menyiapkan aransemen UK garage." },
                { id: "OPT_D", html: "Kelela tidak merilis singel baru, tetapi PinkPantheress tidak menyiapkan remix." },
                { id: "OPT_E", html: "PinkPantheress menyiapkan remix, namun Tinashe tetap menyiapkan aransemen UK garage." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Tulis dua rantai menuju premis terakhir: Rantai 1: $\\sim K \\rightarrow T_{\\text{bersama}}$. Rantai 2: $U \\rightarrow V \\rightarrow A_{\\text{mini}}$. Premis 4: $(T_{\\text{bersama}} \\lor A_{\\text{mini}}) \\rightarrow B$ (berurutan).</li>" +
                  '<li>Karena fakta $\\sim B$, mundur dengan Modus Tollens + De Morgan: <span class="text-red-600 font-bold">$\\sim T_{\\text{bersama}} \\land \\sim A_{\\text{mini}}$</span> (keduanya TIDAK terjadi!).</li>' +
                  '<li>Mundur di Rantai 1: $\\sim T_{\\text{bersama}} \\implies K$ (<span class="text-red-600 font-bold">Kelela merilis singel baru</span>).</li>' +
                  '<li>Mundur di Rantai 2: $\\sim A_{\\text{mini}} \\implies \\sim V \\implies \\sim U$ (<span class="text-red-600 font-bold">Tinashe tidak menyiapkan aransemen UK garage</span>).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 26 -> W5-PU-L5-02
        {
          item_id: "W5-PU-L5-02",
          level: 5,
          topik: "Penalaran Induktif",
          subtopik: "Premis Penghubung Argumen",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PU No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Mata kuliah pemrograman komputer ditawarkan di Fakultas Matematika dan Sains; persentase mahasiswa yang mengambil mata kuliah di fakultas ini berada pada kategori menengah. Mata kuliah ekonomi ditawarkan di Fakultas Bisnis; persentase mahasiswa terbesar mengambil mata kuliah di fakultas ini. Mata kuliah penulisan bisnis ditawarkan di Fakultas Humaniora; persentase mahasiswa terkecil mengambil mata kuliah di fakultas ini. Oleh karena itu, mata kuliah sistem informasi komputer seharusnya ditawarkan di Fakultas Bisnis.</p>" +
                "<p>Kesimpulan di atas akan menjadi jauh lebih masuk akal apabila pernyataan manakah berikut ini ditambahkan sebagai <strong>premis pendukung</strong>?</p>",
              options: [
                { id: "OPT_A", html: "Setiap mata kuliah seharusnya ditawarkan di fakultas yang memiliki persentase mahasiswa lebih besar." },
                { id: "OPT_B", html: "Mata kuliah sistem informasi komputer lebih memiliki kesamaan materi dengan ilmu komputer daripada bisnis." },
                { id: "OPT_C", html: "Lebih sedikit program studi di Fakultas Bisnis yang mewajibkan mata kuliah sistem informasi komputer." },
                { id: "OPT_D", html: "Mata kuliah sistem informasi komputer tidak memiliki relevansi apa pun dengan bidang humaniora." },
                { id: "OPT_E", html: "Lulusan Fakultas Humaniora memiliki peluang lebih besar untuk bekerja di bidang sistem informasi." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Perhatikan pola bukti yang disediakan penulis di ketiga premis: setiap fakultas hanya dibedakan lewat persentase mahasiswanya (Bisnis = terbesar, MIPA = menengah, Humaniora = terkecil).</li>" +
                  '<li>Agar argumen &ldquo;Bisnis punya persentase terbesar $\\implies$ sistem informasi komputer harus ditaruh di Bisnis&rdquo; nyambung secara logis, premis penghubungnya haruslah aturan: <span class="text-red-600 font-bold">Setiap mata kuliah seharusnya ditawarkan di fakultas yang memiliki persentase mahasiswa lebih besar</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 27 -> W5-PU-L5-03 (PGK_TABEL Benar/Salah)
        {
          item_id: "W5-PU-L5-03",
          level: 5,
          topik: "Penalaran Induktif",
          subtopik: "Evaluasi Strategi Solusi Masalah",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 95,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-5 Prosus Inten (PU No. 9 & No. 18)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Andoika mengelola penginapan keluarga di daerah wisata. Tingkat keluar-masuk staf cukup tinggi sehingga pada akhir pekan dan musim liburan jumlah staf kurang, respon tamu lambat, dan banyak tamu enggan kembali. Andoika khawatir staf yang tersisa akan menolak jika terus dibebani tugas tambahan.</p>" +
                "<p>Tentukan apakah setiap penilaian strategi solusi berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Merekrut staf paruh waktu khusus akhir pekan dan masa liburan sesuai perkiraan jumlah tamu merupakan strategi paling efektif mengatasi lonjakan beban kerja."
                },
                {
                  id: "R2",
                  html: "Mewajibkan lembur paksa kepada staf tetap yang tersisa berisiko memperparah tingkat keluar-masuk staf."
                },
                {
                  id: "R3",
                  html: "Strategi kepemimpinan yang baik menuntut Andoika mengambil alih seluruh pekerjaan layanan tamu sendirian agar tidak ada staf yang mengeluh."
                },
                {
                  id: "R4",
                  html: "Memetakan jadwal kerja berbasis proyeksi kunjungan membantu menjaga kecepatan respon tanpa membebani biaya gaji tetap pada hari sepi."
                }
              ],
              ansB64: _e("1B-2B-3S-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> Menjawab langsung akar masalah kekurangan tenaga hanya di akhir pekan/liburan tanpa membebani staf tetap (sesuai kunci TO-5 PU No. 9).</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Benar</span>):</strong> Staf sudah rentan menolak beban tambahan; lembur paksa justru mempercepat <em>turnover</em>.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Salah</span>):</strong> Kepemimpinan adalah mengoordinasikan dan membagi tugas secara efektif (sesuai TO-5 PU No. 18), bukan mengerjakan semuanya sendirian.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Jadwal adaptif menjaga kualitas respon sekaligus efisien biaya gaji pada hari sepi.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 28 -> W5-PU-L5-04 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W5-PU-L5-04",
          level: 5,
          topik: "Penalaran Kuantitatif",
          subtopik: "Optimasi Biaya Dua Mesin Cetak",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 90,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (PU No. 22 & No. 30)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Mesin cetak A berkecepatan $300$ brosur/jam dengan biaya operasional $\\text{Rp}60.000/\\text{jam}$, sedangkan mesin cetak B memiliki kecepatan $1{,}5$ kali lebih cepat daripada mesin A dengan biaya operasional $\\text{Rp}75.000/\\text{jam}$. Untuk menyelesaikan pesanan $3.000$ brosur, sebanyak $60\\%$ brosur dikerjakan oleh mesin B dan sisanya dikerjakan oleh mesin A. Berapakah total biaya operasional (dalam <strong>ribuan rupiah</strong>) untuk menyelesaikan seluruh pesanan tersebut? <em>(Contoh: jika Rp500.000, ketik hanya 500)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("540"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Laju mesin B $= 1{,}5 \\times 300 = 450$ brosur/jam.</li>" +
                  "<li>Porsi mesin B $= 60\\% \\times 3.000 = 1.800$ brosur $\\implies$ waktu $= \\frac{1.800}{450} = 4$ jam $\\implies$ biaya $= 4 \\times 75 = 300$ ribu.</li>" +
                  "<li>Porsi mesin A $= 40\\% \\times 3.000 = 1.200$ brosur $\\implies$ waktu $= \\frac{1.200}{300} = 4$ jam $\\implies$ biaya $= 4 \\times 60 = 240$ ribu.</li>" +
                  '<li>Total biaya $= 300 + 240 =$ <span class="text-red-600 font-bold">$540$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Mesin cetak A berkecepatan $300$ brosur/jam dengan biaya operasional $\\text{Rp}60.000/\\text{jam}$, sedangkan mesin cetak B memiliki kecepatan $1{,}5$ kali lebih cepat daripada mesin A dengan biaya operasional $\\text{Rp}75.000/\\text{jam}$. Untuk menyelesaikan pesanan $4.500$ brosur, sebanyak $60\\%$ brosur dikerjakan oleh mesin B dan sisanya dikerjakan oleh mesin A. Berapakah total biaya operasional (dalam <strong>ribuan rupiah</strong>) untuk menyelesaikan seluruh pesanan tersebut? <em>(Contoh: jika Rp500.000, ketik hanya 500)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("810"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Laju mesin B $= 1{,}5 \\times 300 = 450$ brosur/jam.</li>" +
                  "<li>Porsi mesin B $= 60\\% \\times 4.500 = 2.700$ brosur $\\implies$ waktu $= \\frac{2.700}{450} = 6$ jam $\\implies$ biaya $= 6 \\times 75 = 450$ ribu.</li>" +
                  "<li>Porsi mesin A $= 40\\% \\times 4.500 = 1.800$ brosur $\\implies$ waktu $= \\frac{1.800}{300} = 6$ jam $\\implies$ biaya $= 6 \\times 60 = 360$ ribu.</li>" +
                  '<li>Total biaya $= 450 + 360 =$ <span class="text-red-600 font-bold">$810$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 29 -> W5-PU-L5-05 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W5-PU-L5-05",
          level: 5,
          topik: "Penalaran Kuantitatif",
          subtopik: "Target Rata-Rata Grafik Harga",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (PU No. 29)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Rata-rata harga cabai merah per kilogram selama lima bulan (Januari hingga Mei) tercatat berturut-turut: $\\text{Rp}40.000$, $\\text{Rp}50.000$, $\\text{Rp}45.000$, $\\text{Rp}60.000$, dan $\\text{Rp}55.000$. Apabila rata-rata harga selama enam bulan (Januari hingga Juni) tercatat tepat $\\text{Rp}52.000/\\text{kg}$, berapakah rata-rata harga cabai merah pada bulan Juni (dalam <strong>ribuan rupiah</strong>)? <em>(Contoh: jika Rp60.000, ketik hanya 60)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("62"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Jumlah harga $5$ bulan pertama $= 40 + 50 + 45 + 60 + 55 = 250$ ribu.</li>" +
                  '<li>Total harga $6$ bulan yang ditargetkan $= 6 \\times 52 =$ <span class="text-red-600 font-bold">$312$ ribu</span>.</li>' +
                  '<li>Harga bulan Juni $= 312 - 250 =$ <span class="text-red-600 font-bold">$62$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Rata-rata harga cabai merah per kilogram selama lima bulan (Januari hingga Mei) tercatat berturut-turut: $\\text{Rp}40.000$, $\\text{Rp}50.000$, $\\text{Rp}45.000$, $\\text{Rp}60.000$, dan $\\text{Rp}55.000$. Apabila rata-rata harga selama enam bulan (Januari hingga Juni) tercatat tepat $\\text{Rp}55.000/\\text{kg}$, berapakah rata-rata harga cabai merah pada bulan Juni (dalam <strong>ribuan rupiah</strong>)? <em>(Contoh: jika Rp60.000, ketik hanya 60)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("80"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Jumlah harga $5$ bulan pertama $= 40 + 50 + 45 + 60 + 55 = 250$ ribu.</li>" +
                  '<li>Total harga $6$ bulan yang ditargetkan $= 6 \\times 55 =$ <span class="text-red-600 font-bold">$330$ ribu</span>.</li>' +
                  '<li>Harga bulan Juni $= 330 - 250 =$ <span class="text-red-600 font-bold">$80$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 30 -> W5-PU-L5-06 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W5-PU-L5-06",
          level: 5,
          topik: "Penalaran Kuantitatif",
          subtopik: "Deret Bertingkat & Proporsi Gabungan",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (PU No. 26)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Hasil panen buah naga seorang petani selama empat hari pertama tercatat $12\\text{ kg}$, $15\\text{ kg}$, $19\\text{ kg}$, dan $24\\text{ kg}$ (mengikuti pola kenaikan selisih tetap $+1\\text{ kg}$ tiap hari). Jika sebanyak $20\\%$ dari gabungan hasil panen khusus hari kelima dan hari ketujuh disortir sebagai buah kualitas ekspor, berapakah berat buah kualitas ekspor tersebut (dalam kg)? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("15"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Lanjutkan deret ($+3, +4, +5, +6, +7, +8$): Hari $5 = 24 + 6 = 30\\text{ kg}$, Hari $6 = 37\\text{ kg}$, Hari $7 = 37 + 8 = 45\\text{ kg}$.</li>" +
                  '<li>Gabungan Hari $5 +$ Hari $7 = 30 + 45 =$ <span class="text-red-600 font-bold">$75\\text{ kg}$</span>.</li>' +
                  '<li>Kualitas ekspor $= 20\\% \\times 75 = \\frac{1}{5} \\times 75 =$ <span class="text-red-600 font-bold">$15$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Hasil panen buah naga seorang petani selama empat hari pertama tercatat $12\\text{ kg}$, $15\\text{ kg}$, $19\\text{ kg}$, dan $24\\text{ kg}$ (mengikuti pola kenaikan selisih tetap $+1\\text{ kg}$ tiap hari). Jika sebanyak $40\\%$ dari gabungan hasil panen khusus hari kelima dan hari ketujuh disortir sebagai buah kualitas ekspor, berapakah berat buah kualitas ekspor tersebut (dalam kg)? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("30"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Lanjutkan deret ($+3, +4, +5, +6, +7, +8$): Hari $5 = 24 + 6 = 30\\text{ kg}$, Hari $6 = 37\\text{ kg}$, Hari $7 = 37 + 8 = 45\\text{ kg}$.</li>" +
                  '<li>Gabungan Hari $5 +$ Hari $7 = 30 + 45 =$ <span class="text-red-600 font-bold">$75\\text{ kg}$</span>.</li>' +
                  '<li>Kualitas ekspor $= 40\\% \\times 75 = \\frac{2}{5} \\times 75 =$ <span class="text-red-600 font-bold">$30$</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ]
    }
  };
})();
// END_OF_QUESTIONS_W5_PU_VERIFIED