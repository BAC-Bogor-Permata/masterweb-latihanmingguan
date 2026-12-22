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
     HELPER INLINE SVG GEOMETRI & STATISTIKA RESPONSIF (NO. 9, 15, 19, 25)
  ========================================================================== */

  // No. 9: Diagram lingkaran tunggal (Komik 120°, Novel 200°, Ilmu Pengetahuan 40° arsir)
  var SVG_NO_9 =
    '<svg viewBox="0 0 320 176" class="mx-auto my-3 max-w-[300px] w-full h-auto" role="img" aria-label="Diagram lingkaran koleksi buku perpustakaan">' +
      '<circle cx="96" cy="88" r="74" fill="#ffffff" stroke="#1e293b" stroke-width="2.2" />' +
      '<!-- Juring Ilmu Pengetahuan 40 deg (-20 deg s.d. +20 deg) -->' +
      '<path d="M 96 88 L 165.5 62.7 A 74 74 0 0 1 165.5 113.3 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2" />' +
      '<!-- Batas Komik (120 deg) dan Novel (200 deg) pada -140 deg -->' +
      '<line x1="96" y1="88" x2="39.3" y2="40.4" stroke="#1e293b" stroke-width="2.2" />' +
      '<text x="104" y="45" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Komik</text>' +
      '<text x="104" y="62" text-anchor="middle" font-size="13" fill="#334155">120&deg;</text>' +
      '<text x="86" y="120" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Novel</text>' +
      '<text x="86" y="137" text-anchor="middle" font-size="13" fill="#334155">200&deg;</text>' +
      '<text x="182" y="93" text-anchor="start" font-size="13" font-weight="700" fill="#0f172a">Ilmu Pengetahuan</text>' +
    '</svg>';

  // No. 15: Diagram lingkaran ganda (Set A: Komik 120°, Novel 200°, Ekon 60° | Set B: Komik 150°, Novel 170°, Ekon 90°)
  function svgNo15(komikDeg, novelDeg, ekonDeg) {
    var radSplit = ((-20 - komikDeg) * Math.PI) / 180;
    var bx = (84 + 68 * Math.cos(radSplit)).toFixed(1);
    var by = (88 + 68 * Math.sin(radSplit)).toFixed(1);

    // Sudut pada lingkaran kecil (pusat 272, 88; r = 50)
    // Ekonomi mulai dari -120° (60° -> ke -60°) atau -135° (90° -> ke -45°)
    var ekStart = ekonDeg === 90 ? -135 : -120;
    var ekEnd = ekStart + ekonDeg; // -45 atau -60
    var sainsEnd = ekEnd + 90;     // +45 atau +30

    function ptSmall(deg) {
      var r = (deg * Math.PI) / 180;
      return {
        x: (272 + 50 * Math.cos(r)).toFixed(1),
        y: (88 + 50 * Math.sin(r)).toFixed(1)
      };
    }

    var p1 = ptSmall(ekStart);
    var p2 = ptSmall(ekEnd);
    var p3 = ptSmall(sainsEnd);

    return (
      '<svg viewBox="0 0 345 176" class="mx-auto my-3 max-w-[300px] w-full h-auto" role="img" aria-label="Diagram lingkaran ganda koleksi buku perpustakaan">' +
        '<!-- Lingkaran Besar -->' +
        '<circle cx="84" cy="88" r="68" fill="#ffffff" stroke="#1e293b" stroke-width="2.2" />' +
        '<path d="M 84 88 L 147.9 64.7 A 68 68 0 0 1 147.9 111.3 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2" />' +
        '<line x1="84" y1="88" x2="' + bx + '" y2="' + by + '" stroke="#1e293b" stroke-width="2.2" />' +
        '<text x="86" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Komik</text>' +
        '<text x="86" y="62" text-anchor="middle" font-size="12.5" fill="#334155">' + komikDeg + '&deg;</text>' +
        '<text x="78" y="119" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Novel</text>' +
        '<text x="78" y="135" text-anchor="middle" font-size="12.5" fill="#334155">' + novelDeg + '&deg;</text>' +
        '<!-- Garis putus-putus penghubung -->' +
        '<line x1="147.9" y1="64.7" x2="255" y2="41" stroke="#475569" stroke-width="1.4" stroke-dasharray="5,4" />' +
        '<line x1="147.9" y1="111.3" x2="255" y2="135" stroke="#475569" stroke-width="1.4" stroke-dasharray="5,4" />' +
        '<!-- Lingkaran Kecil (Rincian Ilmu Pengetahuan) -->' +
        '<circle cx="272" cy="88" r="50" fill="#ffffff" stroke="#1e293b" stroke-width="2.2" />' +
        '<line x1="272" y1="88" x2="' + p1.x + '" y2="' + p1.y + '" stroke="#1e293b" stroke-width="1.8" />' +
        '<line x1="272" y1="88" x2="' + p2.x + '" y2="' + p2.y + '" stroke="#1e293b" stroke-width="1.8" />' +
        '<line x1="272" y1="88" x2="' + p3.x + '" y2="' + p3.y + '" stroke="#1e293b" stroke-width="1.8" />' +
        '<text x="272" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Ekonomi</text>' +
        '<text x="272" y="70" text-anchor="middle" font-size="11" fill="#334155">' + ekonDeg + '&deg;</text>' +
        '<text x="302" y="87" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Sains</text>' +
        '<text x="302" y="100" text-anchor="middle" font-size="10.5" fill="#334155">25%</text>' +
        '<text x="256" y="121" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Sejarah</text>' +
      '</svg>'
    );
  }

  // No. 19: Limas persegi terpancung (Kap Lampu Bagian I & Bagian II)
  function svgNo19(alasLbl, bag1Lbl, bag2Lbl) {
    return (
      '<svg viewBox="0 0 290 245" class="mx-auto my-3 max-w-[300px] w-full h-auto" role="img" aria-label="Diagram kap lampu limas persegi terpancung Bagian I dan Bagian II">' +
        '<!-- Rusuk belakang putus-putus -->' +
        '<line x1="120" y1="26" x2="94" y2="164" stroke="#475569" stroke-width="1.6" stroke-dasharray="5,4" />' +
        '<line x1="38" y1="202" x2="94" y2="164" stroke="#475569" stroke-width="1.6" stroke-dasharray="5,4" />' +
        '<line x1="94" y1="164" x2="214" y2="178" stroke="#475569" stroke-width="1.6" stroke-dasharray="5,4" />' +
        '<!-- Alas bawah depan -->' +
        '<polyline points="38,202 158,218 214,178" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />' +
        '<!-- Rusuk tegak depan -->' +
        '<line x1="120" y1="26" x2="38" y2="202" stroke="#1e293b" stroke-width="2.2" />' +
        '<line x1="120" y1="26" x2="158" y2="218" stroke="#1e293b" stroke-width="2.2" />' +
        '<line x1="120" y1="26" x2="214" y2="178" stroke="#1e293b" stroke-width="2.2" />' +
        '<!-- Bidang potong sejajar alas pada 1/3 dari puncak T -->' +
        '<polygon points="92.7,84.7 132.7,90 151.3,76.7 111.3,72" fill="#f1f5f9" fill-opacity="0.65" stroke="#1e293b" stroke-width="2" stroke-linejoin="round" />' +
        '<!-- Label titik -->' +
        '<text x="120" y="18" text-anchor="middle" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">T</text>' +
        '<text x="78" y="89" text-anchor="end" font-size="14" font-style="italic" font-weight="700" fill="#0f172a">E</text>' +
        '<text x="160" y="81" text-anchor="start" font-size="14" font-style="italic" font-weight="700" fill="#0f172a">G</text>' +
        '<text x="26" y="216" text-anchor="end" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">A</text>' +
        '<text x="158" y="236" text-anchor="middle" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">B</text>' +
        '<text x="223" y="183" text-anchor="start" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">C</text>' +
        '<!-- Label ukuran & bagian -->' +
        '<text x="93" y="54" text-anchor="end" font-size="13" font-weight="600" fill="#0f172a">' + bag1Lbl + '</text>' +
        '<text x="53" y="148" text-anchor="end" font-size="13" font-weight="600" fill="#0f172a">' + bag2Lbl + '</text>' +
        '<text x="95" y="232" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">' + alasLbl + '</text>' +
        '<text x="162" y="50" text-anchor="start" font-size="13.5" font-weight="800" fill="#0f172a">Bagian I</text>' +
        '<text x="200" y="128" text-anchor="start" font-size="13.5" font-weight="800" fill="#0f172a">Bagian II</text>' +
      '</svg>'
    );
  }

  // No. 25: Limas persegi utuh dipotong sejajar alas (bidang potong merah)
  function svgNo25(topLbl, botLbl) {
    return (
      '<svg viewBox="0 0 265 235" class="mx-auto my-3 max-w-[300px] w-full h-auto" role="img" aria-label="Diagram pemotongan limas persegi sejajar alas">' +
        '<!-- Rusuk belakang putus-putus -->' +
        '<line x1="132" y1="26" x2="94" y2="160" stroke="#475569" stroke-width="1.6" stroke-dasharray="5,4" />' +
        '<line x1="42" y1="200" x2="94" y2="160" stroke="#475569" stroke-width="1.6" stroke-dasharray="5,4" />' +
        '<line x1="94" y1="160" x2="226" y2="176" stroke="#475569" stroke-width="1.6" stroke-dasharray="5,4" />' +
        '<!-- Alas bawah & rusuk tegak depan -->' +
        '<polyline points="42,200 176,216 226,176" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />' +
        '<line x1="132" y1="26" x2="42" y2="200" stroke="#1e293b" stroke-width="2.2" />' +
        '<line x1="132" y1="26" x2="176" y2="216" stroke="#1e293b" stroke-width="2.2" />' +
        '<line x1="132" y1="26" x2="226" y2="176" stroke="#1e293b" stroke-width="2.2" />' +
        '<!-- Bidang potong merah pada rasio 2/5 dari T -->' +
        '<polyline points="96,95.6 116.8,79.6 169.6,86" fill="none" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="5,4" />' +
        '<polyline points="96,95.6 149.6,102 169.6,86" fill="none" stroke="#b91c1c" stroke-width="2.4" stroke-linejoin="round" />' +
        '<!-- Label -->' +
        '<text x="132" y="18" text-anchor="middle" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">T</text>' +
        '<text x="100" y="61" text-anchor="end" font-size="13.5" font-weight="600" fill="#0f172a">' + topLbl + '</text>' +
        '<text x="58" y="152" text-anchor="end" font-size="13.5" font-weight="600" fill="#0f172a">' + botLbl + '</text>' +
      '</svg>'
    );
  }

  /* ==========================================================================
     BANK SOAL W3_PM — 30 BUTIR LENGKAP (6 SOAL x 5 LEVEL + 26 VARIAN SET B)
  ========================================================================== */
  window.LATIHAN_BANK["W3_PM"] = {
    week_id: "W3",
    subtes: "PM",
    subtes_name: "Penalaran Matematika",
    levels: {
      /* ======================================================================
         LEVEL 1 — FONDASI SANGAT DASAR (No. 1 s.d. No. 6)
      ====================================================================== */
      1: [
        // No. 1 -> W3-PM-L1-01 (Bervarian A & B)
        {
          item_id: "W3-PM-L1-01",
          level: 1,
          topik: "Aljabar & Pemodelan",
          subtopik: "Aritmetika Transaksi Sederhana",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 1)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Di sebuah koperasi sekolah, harga sebuah buku tulis adalah $\\text{Rp}8.000{,}00$, sebuah pensil $\\text{Rp}4.000{,}00$, dan sebuah pulpen $\\text{Rp}3.000{,}00$. Rina membeli $2$ buku tulis, $3$ pensil, dan $2$ pulpen, lalu membayar dengan selembar uang $\\text{Rp}50.000{,}00$. Besar uang kembalian yang diterima Rina adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}12.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}14.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}16.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}18.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}34.000{,}00$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung total belanjaan Rina: $2(8.000) + 3(4.000) + 2(3.000) = 16.000 + 12.000 + 6.000 =$ <span class=\"text-red-600 font-bold\">$\\text{Rp}34.000{,}00$</span>.</li>" +
                  '<li>Jangan berhenti di total belanja (jebakan)! Hitung uang kembalian: $50.000 - 34.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}16.000{,}00$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Di sebuah koperasi sekolah, harga sebuah buku tulis adalah $\\text{Rp}9.000{,}00$, sebuah pensil $\\text{Rp}3.000{,}00$, dan sebuah pulpen $\\text{Rp}2.000{,}00$. Rina membeli $2$ buku tulis, $4$ pensil, dan $3$ pulpen, lalu membayar dengan selembar uang $\\text{Rp}50.000{,}00$. Besar uang kembalian yang diterima Rina adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}10.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}12.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}14.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}16.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}36.000{,}00$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung total belanjaan Rina: $2(9.000) + 4(3.000) + 3(2.000) = 18.000 + 12.000 + 6.000 =$ <span class=\"text-red-600 font-bold\">$\\text{Rp}36.000{,}00$</span>.</li>" +
                  '<li>Jangan berhenti di total belanja (jebakan)! Hitung uang kembalian: $50.000 - 36.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}14.000{,}00$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 2 -> W3-PM-L1-02 (Bervarian A & B)
        {
          item_id: "W3-PM-L1-02",
          level: 1,
          topik: "Bilangan & Pengukuran",
          subtopik: "Estimasi Kebutuhan Galon Air",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 6)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Kebutuhan air minum harian empat anggota keluarga Pak Hendra adalah: Ayah $3{,}0\\text{ liter}$, Ibu $2{,}2\\text{ liter}$, Kakak $2{,}4\\text{ liter}$, dan Adik $1{,}4\\text{ liter}$. Jika satu galon berisi $19\\text{ liter}$, berapakah jumlah minimal galon yang harus disiapkan agar mencukupi kebutuhan keluarga selama $5$ hari?</p>",
              options: [
                { id: "OPT_A", html: "$2$ galon" },
                { id: "OPT_B", html: "$3$ galon" },
                { id: "OPT_C", html: "$4$ galon" },
                { id: "OPT_D", html: "$5$ galon" },
                { id: "OPT_E", html: "$6$ galon" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Jumlahkan kebutuhan per hari: $3{,}0 + 2{,}2 + 2{,}4 + 1{,}4 =$ <span class=\"text-red-600 font-bold\">$9{,}0\\text{ liter/hari}$</span>.</li>" +
                  "<li>Kalikan $5$ hari: $5 \\times 9{,}0 = 45\\text{ liter}$.</li>" +
                  '<li>Bagi dengan isi $1$ galon ($19\\text{ liter}$): $\\frac{45}{19} \\approx 2{,}37 \\implies$ wajib dibulatkan ke atas menjadi <span class="text-red-600 font-bold">$3$ galon</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Total kebutuhan air minum harian seluruh anggota keluarga Pak Hendra adalah $10{,}0\\text{ liter/hari}$. Jika satu galon berisi $19\\text{ liter}$, berapakah jumlah minimal galon yang harus disiapkan agar mencukupi kebutuhan keluarga selama $6$ hari?</p>",
              options: [
                { id: "OPT_A", html: "$2$ galon" },
                { id: "OPT_B", html: "$3$ galon" },
                { id: "OPT_C", html: "$4$ galon" },
                { id: "OPT_D", html: "$5$ galon" },
                { id: "OPT_E", html: "$6$ galon" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung total kebutuhan air selama $6$ hari: $6 \\times 10{,}0 =$ <span class=\"text-red-600 font-bold\">$60\\text{ liter}$</span>.</li>" +
                  '<li>Bagi dengan isi $1$ galon ($19\\text{ liter}$): $\\frac{60}{19} \\approx 3{,}16 \\implies$ wajib dibulatkan ke atas menjadi <span class="text-red-600 font-bold">$4$ galon</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 3 -> W3-PM-L1-03 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W3-PM-L1-03",
          level: 1,
          topik: "Data & Ketidakpastian",
          subtopik: "Diagram Lingkaran Dasar",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 50,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 9)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah perpustakaan mini memiliki total $360$ buku yang terbagi menjadi tiga kategori dalam diagram lingkaran: Novel menempati sudut $180^\\circ$, Komik menempati sudut $120^\\circ$, dan sisanya adalah buku Sains. Berapakah banyak buku Sains di perpustakaan mini tersebut? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("60"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari besar sudut juring Sains: <span class="text-red-600 font-bold">$360^\\circ - (180^\\circ + 120^\\circ) = 60^\\circ$</span>.</li>' +
                  '<li>Hitung banyak buku Sains: $\\frac{60^\\circ}{360^\\circ} \\times 360 =$ <span class="text-red-600 font-bold">$60$ buku</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sebuah perpustakaan mini memiliki total $720$ buku yang terbagi menjadi tiga kategori dalam diagram lingkaran: Novel menempati sudut $150^\\circ$, Komik menempati sudut $130^\\circ$, dan sisanya adalah buku Sains. Berapakah banyak buku Sains di perpustakaan mini tersebut? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("160"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari besar sudut juring Sains: <span class="text-red-600 font-bold">$360^\\circ - (150^\\circ + 130^\\circ) = 80^\\circ$</span>.</li>' +
                  '<li>Hitung banyak buku Sains: $\\frac{80^\\circ}{360^\\circ} \\times 720 = 80 \\times 2 =$ <span class="text-red-600 font-bold">$160$ buku</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 4 -> W3-PM-L1-04 (Bervarian A & B)
        {
          item_id: "W3-PM-L1-04",
          level: 1,
          topik: "Geometri & Pengukuran",
          subtopik: "Luas Lantai & Waktu Pemasangan",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 15)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Lantai sebuah ruang belajar berbentuk persegi panjang berukuran $4\\text{ m} \\times 3\\text{ m}$ akan dipasang keramik. Jika seorang tukang membutuhkan waktu rata-rata $10$ menit untuk memasang keramik seluas $3\\text{ m}^2$, berapakah total waktu yang dibutuhkan untuk menutupi seluruh lantai?</p>",
              options: [
                { id: "OPT_A", html: "$30$ menit" },
                { id: "OPT_B", html: "$40$ menit" },
                { id: "OPT_C", html: "$45$ menit" },
                { id: "OPT_D", html: "$50$ menit" },
                { id: "OPT_E", html: "$60$ menit" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung luas lantai: <span class="text-red-600 font-bold">$L = 4 \\times 3 = 12\\text{ m}^2$</span>.</li>' +
                  '<li>Pakai perbandingan senilai: $\\text{Waktu} = \\frac{12}{3} \\times 10 = 4 \\times 10 =$ <span class="text-red-600 font-bold">$40$ menit</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Lantai sebuah ruang belajar berbentuk persegi panjang berukuran $5\\text{ m} \\times 3\\text{ m}$ akan dipasang keramik. Jika seorang tukang membutuhkan waktu rata-rata $12$ menit untuk memasang keramik seluas $3\\text{ m}^2$, berapakah total waktu yang dibutuhkan untuk menutupi seluruh lantai?</p>",
              options: [
                { id: "OPT_A", html: "$36$ menit" },
                { id: "OPT_B", html: "$45$ menit" },
                { id: "OPT_C", html: "$48$ menit" },
                { id: "OPT_D", html: "$60$ menit" },
                { id: "OPT_E", html: "$72$ menit" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung luas lantai: <span class="text-red-600 font-bold">$L = 5 \\times 3 = 15\\text{ m}^2$</span>.</li>' +
                  '<li>Pakai perbandingan senilai: $\\text{Waktu} = \\frac{15}{3} \\times 12 = 5 \\times 12 =$ <span class="text-red-600 font-bold">$60$ menit</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 5 -> W3-PM-L1-05 (Bervarian A & B)
        {
          item_id: "W3-PM-L1-05",
          level: 1,
          topik: "Geometri & Pengukuran",
          subtopik: "Volume Limas Persegi",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 17)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah hiasan berbentuk limas persegi memiliki panjang sisi alas $10\\text{ cm}$ dan tinggi limas $12\\text{ cm}$. Volume hiasan limas tersebut adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$240\\text{ cm}^3$" },
                { id: "OPT_B", html: "$360\\text{ cm}^3$" },
                { id: "OPT_C", html: "$400\\text{ cm}^3$" },
                { id: "OPT_D", html: "$600\\text{ cm}^3$" },
                { id: "OPT_E", html: "$1.200\\text{ cm}^3$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat rumus wajib volume limas: <span class="text-red-600 font-bold">$V = \\frac{1}{3} \\times \\text{Luas Alas} \\times \\text{Tinggi}$</span>.</li>' +
                  '<li>Hitung langsung: $V = \\frac{1}{3} \\times (10 \\times 10) \\times 12 = 100 \\times 4 =$ <span class="text-red-600 font-bold">$400\\text{ cm}^3$</span> (awas jebakan $1.200\\text{ cm}^3$ karena lupa dikali $\\frac{1}{3}$!).</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sebuah hiasan berbentuk limas persegi memiliki panjang sisi alas $12\\text{ cm}$ dan tinggi limas $10\\text{ cm}$. Volume hiasan limas tersebut adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$360\\text{ cm}^3$" },
                { id: "OPT_B", html: "$420\\text{ cm}^3$" },
                { id: "OPT_C", html: "$480\\text{ cm}^3$" },
                { id: "OPT_D", html: "$720\\text{ cm}^3$" },
                { id: "OPT_E", html: "$1.440\\text{ cm}^3$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat rumus wajib volume limas: <span class="text-red-600 font-bold">$V = \\frac{1}{3} \\times \\text{Luas Alas} \\times \\text{Tinggi}$</span>.</li>' +
                  '<li>Hitung langsung: $V = \\frac{1}{3} \\times (12 \\times 12) \\times 10 = 48 \\times 10 =$ <span class="text-red-600 font-bold">$480\\text{ cm}^3$</span> (awas jebakan $1.440\\text{ cm}^3$ karena lupa dikali $\\frac{1}{3}$!).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 6 -> W3-PM-L1-06 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W3-PM-L1-06",
          level: 1,
          topik: "Aljabar & Pemodelan",
          subtopik: "Persamaan Linear Satu Variabel",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 50,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 3)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Di sebuah toko alat tulis, harga sebuah buku tulis adalah $\\text{Rp}10.000{,}00$ dan harga sebuah pensil adalah $\\text{Rp}4.000{,}00$. Jika Dito membayar pas sebesar $\\text{Rp}42.000{,}00$ untuk membeli $3$ buah buku tulis dan sejumlah pensil, berapakah banyak pensil yang dibeli Dito? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("3"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung biaya $3$ buku tulis: $3 \\times 10.000 = \\text{Rp}30.000{,}00$.</li>" +
                  "<li>Sisa uang untuk membeli pensil: $42.000 - 30.000 = \\text{Rp}12.000{,}00$.</li>" +
                  '<li>Banyak pensil $= \\frac{12.000}{4.000} =$ <span class="text-red-600 font-bold">$3$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Di sebuah toko alat tulis, harga sebuah buku tulis adalah $\\text{Rp}8.000{,}00$ dan harga sebuah pensil adalah $\\text{Rp}3.000{,}00$. Jika Dito membayar pas sebesar $\\text{Rp}39.000{,}00$ untuk membeli $3$ buah buku tulis dan sejumlah pensil, berapakah banyak pensil yang dibeli Dito? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("5"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung biaya $3$ buku tulis: $3 \\times 8.000 = \\text{Rp}24.000{,}00$.</li>" +
                  "<li>Sisa uang untuk membeli pensil: $39.000 - 24.000 = \\text{Rp}15.000{,}00$.</li>" +
                  '<li>Banyak pensil $= \\frac{15.000}{3.000} =$ <span class="text-red-600 font-bold">$5$</span>.</li>' +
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
        // No. 7 -> W3-PM-L2-01 (Bervarian A & B)
        {
          item_id: "W3-PM-L2-01",
          level: 2,
          topik: "Aljabar & Pemodelan",
          subtopik: "SPLDV Substitusi",
          format: "PG_5",
          t_min: 8,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 2)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Di kantin sekolah, harga sebuah buku tulis adalah $\\text{Rp}5.000{,}00$ lebih mahal daripada harga sebuah pensil. Jika harga $2$ buah buku tulis dan $3$ buah pensil adalah $\\text{Rp}35.000{,}00$, berapakah selisih harga $3$ buah pensil dengan sebuah buku tulis?</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}3.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}5.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}6.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}8.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}10.000{,}00$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Tulis modelnya: $B = P + 5.000$, dan $2B + 3P = 35.000$.</li>" +
                  '<li>Substitusi $B$: $2(P + 5.000) + 3P = 35.000 \\implies 5P + 10.000 = 35.000 \\implies$ <span class="text-red-600 font-bold">$P = 5.000$</span>, lalu <span class="text-red-600 font-bold">$B = 10.000$</span>.</li>' +
                  '<li>Hitung target: $3P - B = 3(5.000) - 10.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}5.000{,}00$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Di kantin sekolah, harga sebuah buku tulis adalah $\\text{Rp}4.000{,}00$ lebih mahal daripada harga sebuah pensil. Jika harga $2$ buah buku tulis dan $3$ buah pensil adalah $\\text{Rp}28.000{,}00$, berapakah selisih harga $3$ buah pensil dengan sebuah buku tulis?</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}2.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}4.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}5.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}6.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}8.000{,}00$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Tulis modelnya: $B = P + 4.000$, dan $2B + 3P = 28.000$.</li>" +
                  '<li>Substitusi $B$: $2(P + 4.000) + 3P = 28.000 \\implies 5P + 8.000 = 28.000 \\implies$ <span class="text-red-600 font-bold">$P = 4.000$</span>, lalu <span class="text-red-600 font-bold">$B = 8.000$</span>.</li>' +
                  '<li>Hitung target: $3P - B = 3(4.000) - 8.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}4.000{,}00$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 8 -> W3-PM-L2-02 (Bervarian A & B)
        {
          item_id: "W3-PM-L2-02",
          level: 2,
          topik: "Bilangan & Pengukuran",
          subtopik: "Biaya Minimal Air Minum Mingguan",
          format: "PG_5",
          t_min: 8,
          t_soft: 75,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 8)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Keluarga Bu Ani terdiri atas $5$ orang dengan berat badan: Bu Ani $55\\text{ kg}$, Pak Budi $75\\text{ kg}$, Cecep $65\\text{ kg}$, Deni $60\\text{ kg}$, dan Eni $45\\text{ kg}$. Anjuran kebutuhan air minum per hari berdasarkan berat badan adalah: $45\\text{ kg} \\rightarrow 1{,}9\\text{ L}$; $55\\text{ kg} \\rightarrow 2{,}3\\text{ L}$; $60\\text{ kg} \\rightarrow 2{,}5\\text{ L}$; $65\\text{ kg} \\rightarrow 2{,}7\\text{ L}$; dan $75\\text{ kg} \\rightarrow 3{,}2\\text{ L}$. Satu galon air minum merek X berisi $19\\text{ liter}$ dan dijual seharga $\\text{Rp}40.000{,}00$. Total biaya minimal yang dibutuhkan untuk memenuhi kebutuhan air minum keluarga Bu Ani selama seminggu ($7$ hari) adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}280.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}240.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}220.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}200.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}160.000{,}00$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Total kebutuhan per hari: $2{,}3 + 3{,}2 + 2{,}7 + 2{,}5 + 1{,}9 =$ <span class=\"text-red-600 font-bold\">$12{,}6\\text{ liter/hari}$</span>.</li>" +
                  "<li>Total kebutuhan $7$ hari: $7 \\times 12{,}6 = 88{,}2\\text{ liter}$.</li>" +
                  '<li>Banyak galon minimal: $\\frac{88{,}2}{19} \\approx 4{,}64 \\implies$ bulatkan ke atas jadi <span class="text-red-600 font-bold">$5$ galon</span>.</li>' +
                  '<li>Total biaya $= 5 \\times 40.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}200.000{,}00$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Keluarga Bu Ani terdiri atas $5$ orang dengan berat badan: Bu Ani $55\\text{ kg}$, Pak Budi $75\\text{ kg}$, Cecep $65\\text{ kg}$, Deni $60\\text{ kg}$, dan Eni $45\\text{ kg}$. Anjuran kebutuhan air minum per hari berdasarkan berat badan adalah: $45\\text{ kg} \\rightarrow 1{,}9\\text{ L}$; $55\\text{ kg} \\rightarrow 2{,}3\\text{ L}$; $60\\text{ kg} \\rightarrow 2{,}5\\text{ L}$; $65\\text{ kg} \\rightarrow 2{,}7\\text{ L}$; dan $75\\text{ kg} \\rightarrow 3{,}2\\text{ L}$. Satu galon air minum merek X berisi $19\\text{ liter}$ dan dijual seharga $\\text{Rp}35.000{,}00$. Total biaya minimal yang dibutuhkan untuk memenuhi kebutuhan air minum keluarga Bu Ani selama seminggu ($7$ hari) adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}245.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}210.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}190.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}175.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}140.000{,}00$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Total kebutuhan per hari: $2{,}3 + 3{,}2 + 2{,}7 + 2{,}5 + 1{,}9 =$ <span class=\"text-red-600 font-bold\">$12{,}6\\text{ liter/hari}$</span>.</li>" +
                  "<li>Total kebutuhan $7$ hari: $7 \\times 12{,}6 = 88{,}2\\text{ liter}$.</li>" +
                  '<li>Banyak galon minimal: $\\frac{88{,}2}{19} \\approx 4{,}64 \\implies$ bulatkan ke atas jadi <span class="text-red-600 font-bold">$5$ galon</span>.</li>' +
                  '<li>Total biaya $= 5 \\times 35.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}175.000{,}00$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 9 -> W3-PM-L2-03 (Bervarian A & B + INLINE SVG)
        {
          item_id: "W3-PM-L2-03",
          level: 2,
          topik: "Data & Ketidakpastian",
          subtopik: "Proporsi Sudut Diagram Lingkaran",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 9)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Koleksi buku sebuah perpustakaan disajikan dalam diagram lingkaran berikut: Novel menempati $200^\\circ$, Komik menempati $120^\\circ$, dan sisanya adalah buku Ilmu Pengetahuan.</p>" +
                SVG_NO_9 +
                "<p>Jika banyak buku Ilmu Pengetahuan adalah $80$ buah, berapakah banyak buku Novel?</p>",
              options: [
                { id: "OPT_A", html: "$240$ buah" },
                { id: "OPT_B", html: "$320$ buah" },
                { id: "OPT_C", html: "$400$ buah" },
                { id: "OPT_D", html: "$480$ buah" },
                { id: "OPT_E", html: "$600$ buah" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung sudut Ilmu Pengetahuan: <span class="text-red-600 font-bold">$360^\\circ - 200^\\circ - 120^\\circ = 40^\\circ$</span>.</li>' +
                  '<li>Pakai perbandingan langsung sudut: $\\text{Novel} = \\frac{200^\\circ}{40^\\circ} \\times 80 = 5 \\times 80 =$ <span class="text-red-600 font-bold">$400$ buah</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Koleksi buku sebuah perpustakaan disajikan dalam diagram lingkaran berikut: Novel menempati $200^\\circ$, Komik menempati $120^\\circ$, dan sisanya adalah buku Ilmu Pengetahuan.</p>" +
                SVG_NO_9 +
                "<p>Jika banyak buku Ilmu Pengetahuan adalah $100$ buah, berapakah banyak buku Novel?</p>",
              options: [
                { id: "OPT_A", html: "$300$ buah" },
                { id: "OPT_B", html: "$400$ buah" },
                { id: "OPT_C", html: "$500$ buah" },
                { id: "OPT_D", html: "$600$ buah" },
                { id: "OPT_E", html: "$750$ buah" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung sudut Ilmu Pengetahuan: <span class="text-red-600 font-bold">$360^\\circ - 200^\\circ - 120^\\circ = 40^\\circ$</span>.</li>' +
                  '<li>Pakai perbandingan langsung sudut: $\\text{Novel} = \\frac{200^\\circ}{40^\\circ} \\times 100 = 5 \\times 100 =$ <span class="text-red-600 font-bold">$500$ buah</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 10 -> W3-PM-L2-04 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W3-PM-L2-04",
          level: 2,
          topik: "Geometri & Pengukuran",
          subtopik: "Total Waktu Pemasangan Ubin",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 60,
          shuffle: false,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 15)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Lantai suatu gedung penyimpanan berbentuk persegi panjang dengan ukuran $6{,}5\\text{ m} \\times 6\\text{ m}$ akan dipasang ubin. Diketahui rata-rata waktu yang dibutuhkan untuk menutupi $3\\text{ m}^2$ lantai dengan ubin adalah $10$ menit. Total waktu yang dibutuhkan untuk memasang ubin pada seluruh bagian lantai adalah ... menit. <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("130"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung luas seluruh lantai: <span class="text-red-600 font-bold">$L = 6{,}5 \\times 6 = 39\\text{ m}^2$</span>.</li>' +
                  '<li>Karena $3\\text{ m}^2$ butuh $10$ menit, maka total waktu $= \\frac{39}{3} \\times 10 = 13 \\times 10 =$ <span class="text-red-600 font-bold">$130$ menit</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Lantai suatu gedung penyimpanan berbentuk persegi panjang dengan ukuran $7{,}5\\text{ m} \\times 6\\text{ m}$ akan dipasang ubin. Diketahui rata-rata waktu yang dibutuhkan untuk menutupi $3\\text{ m}^2$ lantai dengan ubin adalah $8$ menit. Total waktu yang dibutuhkan untuk memasang ubin pada seluruh bagian lantai adalah ... menit. <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("120"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung luas seluruh lantai: <span class="text-red-600 font-bold">$L = 7{,}5 \\times 6 = 45\\text{ m}^2$</span>.</li>' +
                  '<li>Karena $3\\text{ m}^2$ butuh $8$ menit, maka total waktu $= \\frac{45}{3} \\times 8 = 15 \\times 8 =$ <span class="text-red-600 font-bold">$120$ menit</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 11 -> W3-PM-L2-05 (Bervarian A & B)
        {
          item_id: "W3-PM-L2-05",
          level: 2,
          topik: "Geometri & Pengukuran",
          subtopik: "Kelipatan & Ukuran Ubin Tanpa Potong",
          format: "PG_5",
          t_min: 8,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 16)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Lantai sebuah ruangan berukuran $4{,}8\\text{ m} \\times 3{,}6\\text{ m}$ akan dipasang ubin persegi yang seluruhnya utuh tanpa pemotongan. Dari lima pilihan ukuran ubin di bawah ini, manakah ukuran ubin terbesar yang dapat digunakan?</p>",
              options: [
                { id: "OPT_A", html: "$40\\text{ cm} \\times 40\\text{ cm}$" },
                { id: "OPT_B", html: "$50\\text{ cm} \\times 50\\text{ cm}$" },
                { id: "OPT_C", html: "$60\\text{ cm} \\times 60\\text{ cm}$" },
                { id: "OPT_D", html: "$70\\text{ cm} \\times 70\\text{ cm}$" },
                { id: "OPT_E", html: "$80\\text{ cm} \\times 80\\text{ cm}$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah ukuran lantai ke sentimeter: $480\\text{ cm} \\times 360\\text{ cm}$.</li>" +
                  '<li>Syarat tanpa potong: <span class="text-red-600 font-bold">sisi ubin wajib membagi habis $480$ DAN $360$ sekaligus</span>.</li>' +
                  '<li>Uji dari opsi terbesar: $80$ tidak membagi $360$; $70$ tidak membagi keduanya; <span class="text-red-600 font-bold">$60$ membagi keduanya ($480 : 60 = 8$ dan $360 : 60 = 6$)</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Lantai sebuah ruangan berukuran $4{,}5\\text{ m} \\times 3{,}0\\text{ m}$ akan dipasang ubin persegi yang seluruhnya utuh tanpa pemotongan. Dari lima pilihan ukuran ubin di bawah ini, manakah ukuran ubin terbesar yang dapat digunakan?</p>",
              options: [
                { id: "OPT_A", html: "$30\\text{ cm} \\times 30\\text{ cm}$" },
                { id: "OPT_B", html: "$40\\text{ cm} \\times 40\\text{ cm}$" },
                { id: "OPT_C", html: "$50\\text{ cm} \\times 50\\text{ cm}$" },
                { id: "OPT_D", html: "$60\\text{ cm} \\times 60\\text{ cm}$" },
                { id: "OPT_E", html: "$75\\text{ cm} \\times 75\\text{ cm}$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah ukuran lantai ke sentimeter: $450\\text{ cm} \\times 300\\text{ cm}$.</li>" +
                  '<li>Syarat tanpa potong: <span class="text-red-600 font-bold">sisi ubin wajib membagi habis $450$ DAN $300$ sekaligus</span>.</li>' +
                  '<li>Uji langsung dari opsi terbesar: <span class="text-red-600 font-bold">$75$ membagi habis keduanya ($450 : 75 = 6$ dan $300 : 75 = 4$)</span>, sehingga $75\\text{ cm} \\times 75\\text{ cm}$ adalah ukuran terbesar.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 12 -> W3-PM-L2-06 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W3-PM-L2-06",
          level: 2,
          topik: "Geometri & Pengukuran",
          subtopik: "Kerangka Kawat Limas Terpancung",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 65,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 18)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah kerangka kap lampu berbentuk limas persegi terpancung dibuat dari kawat. Panjang setiap rusuk alas bawahnya $24\\text{ cm}$, setiap rusuk tutup atasnya $10\\text{ cm}$, dan empat rusuk miring penghubungnya masing-masing $15\\text{ cm}$. Berapakah panjang minimal kawat (dalam cm) yang diperlukan untuk membuat kerangka tersebut? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("196"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Limas persegi terpancung memiliki <span class="text-red-600 font-bold">$12$ rusuk</span>: $4$ rusuk alas bawah, $4$ rusuk atas, dan $4$ rusuk miring.</li>' +
                  '<li>Hitung total kawat: $4 \\times (24 + 10 + 15) = 4 \\times 49 =$ <span class="text-red-600 font-bold">$196\\text{ cm}$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sebuah kerangka kap lampu berbentuk limas persegi terpancung dibuat dari kawat. Panjang setiap rusuk alas bawahnya $30\\text{ cm}$, setiap rusuk tutup atasnya $12\\text{ cm}$, dan empat rusuk miring penghubungnya masing-masing $18\\text{ cm}$. Berapakah panjang minimal kawat (dalam cm) yang diperlukan untuk membuat kerangka tersebut? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("240"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Limas persegi terpancung memiliki <span class="text-red-600 font-bold">$12$ rusuk</span>: $4$ rusuk alas bawah, $4$ rusuk atas, dan $4$ rusuk miring.</li>' +
                  '<li>Hitung total kawat: $4 \\times (30 + 12 + 18) = 4 \\times 60 =$ <span class="text-red-600 font-bold">$240\\text{ cm}$</span>.</li>' +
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
        // No. 13 -> W3-PM-L3-01 (Bervarian A & B)
        {
          item_id: "W3-PM-L3-01",
          level: 3,
          topik: "Aljabar & Pemodelan",
          subtopik: "SPLTV Konteks Kantin Sekolah",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 1)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Pada sebuah kantin sekolah, Ayu membeli $3$ buah buku tulis, sebuah pensil, dan $2$ buah pulpen seharga $\\text{Rp}39.000{,}00$. Budi membeli sebuah buku tulis, $2$ buah pensil, dan $3$ buah pulpen seharga $\\text{Rp}26.000{,}00$. Di kantin tersebut, harga sebuah buku tulis $\\text{Rp}5.000{,}00$ lebih mahal daripada harga sebuah pensil.</p>" +
                "<p>Jika Andi membeli $2$ buah buku tulis, $4$ buah pensil, dan $5$ buah pulpen, kemudian ia membayar $\\text{Rp}100.000{,}00$, maka uang kembalian yang harus Andi terima adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}20.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}30.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}40.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}50.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}60.000{,}00$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Substitusi $B = P + 5$ (dalam ribuan) ke kedua transaksi: Ayu $3(P + 5) + P + 2U = 39 \\implies 2P + U = 12$; Budi $(P + 5) + 2P + 3U = 26 \\implies 3P + 3U = 21 \\implies P + U = 7$.</li>" +
                  '<li>Kurangkan keduanya: <span class="text-red-600 font-bold">$P = 5$ ($\\text{Rp}5.000$)</span>, maka <span class="text-red-600 font-bold">$U = 2$ ($\\text{Rp}2.000$)</span> dan <span class="text-red-600 font-bold">$B = 10$ ($\\text{Rp}10.000$)</span>.</li>' +
                  '<li>Belanja Andi: $2(10) + 4(5) + 5(2) = 50$ ($\\text{Rp}50.000$). Kembalian $= 100.000 - 50.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}50.000{,}00$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Pada sebuah kantin sekolah, Ayu membeli $3$ buah buku tulis, sebuah pensil, dan $2$ buah pulpen seharga $\\text{Rp}34.000{,}00$. Budi membeli sebuah buku tulis, $2$ buah pensil, dan $3$ buah pulpen seharga $\\text{Rp}25.000{,}00$. Di kantin tersebut, harga sebuah buku tulis $\\text{Rp}4.000{,}00$ lebih mahal daripada harga sebuah pensil.</p>" +
                "<p>Jika Andi membeli $2$ buah buku tulis, $4$ buah pensil, dan $5$ buah pulpen, kemudian ia membayar $\\text{Rp}100.000{,}00$, maka uang kembalian yang harus Andi terima adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}43.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}47.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}50.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}53.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}57.000{,}00$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Substitusi $B = P + 4$ (dalam ribuan) ke kedua transaksi: Ayu $3(P + 4) + P + 2U = 34 \\implies 2P + U = 11$; Budi $(P + 4) + 2P + 3U = 25 \\implies 3P + 3U = 21 \\implies P + U = 7$.</li>" +
                  '<li>Kurangkan keduanya: <span class="text-red-600 font-bold">$P = 4$ ($\\text{Rp}4.000$)</span>, maka <span class="text-red-600 font-bold">$U = 3$ ($\\text{Rp}3.000$)</span> dan <span class="text-red-600 font-bold">$B = 8$ ($\\text{Rp}8.000$)</span>.</li>' +
                  '<li>Belanja Andi: $2(8) + 4(4) + 5(3) = 47$ ($\\text{Rp}47.000$). Kembalian $= 100.000 - 47.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}53.000{,}00$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 14 -> W3-PM-L3-02 (Non-Varian — Pernyataan 1-4, shuffle: false)
        {
          item_id: "W3-PM-L3-02",
          level: 3,
          topik: "Bilangan & Pengukuran",
          subtopik: "Evaluasi Takaran Gelas Air Minum",
          format: "PG_5",
          t_min: 10,
          t_soft: 90,
          shuffle: false,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kebutuhan air minum harian keluarga Bu Ani adalah: Bu Ani ($55\\text{ kg}$) $= 2{,}3\\text{ L}$; Pak Budi ($75\\text{ kg}$) $= 3{,}2\\text{ L}$; Cecep ($65\\text{ kg}$) $= 2{,}7\\text{ L}$; Deni ($60\\text{ kg}$) $= 2{,}5\\text{ L}$; dan Eni ($45\\text{ kg}$) $= 1{,}9\\text{ L}$. Di rumah tersebut tersedia $3$ ukuran gelas: gelas kecil $= 160\\text{ ml}$, gelas sedang $= 220\\text{ ml}$, dan gelas besar $= 350\\text{ ml}$.</p>" +
                "<p>Perhatikan empat pernyataan berikut:</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) Kebutuhan air minum Bu Ani tidak akan terpenuhi jika ia minum $5$ gelas besar dan $2$ gelas sedang dalam sehari.</li>" +
                  "<li>(2) Kebutuhan air minum Pak Budi akan terpenuhi jika ia minum $7$ gelas besar dalam sehari.</li>" +
                  "<li>(3) Agar kebutuhan air minum Eni terpenuhi selama sehari, ia cukup minum $5$ gelas sedang dan $5$ gelas kecil.</li>" +
                  "<li>(4) Jumlah kebutuhan air minum Cecep dan Deni dalam sehari setara dengan $16$ gelas besar.</li>" +
                "</ol>" +
                "<p>Pernyataan di atas yang benar adalah ...</p>",
              options: [
                { id: "OPT_A", html: "(1), (2), dan (3)" },
                { id: "OPT_B", html: "(1) dan (3)" },
                { id: "OPT_C", html: "(2) dan (4)" },
                { id: "OPT_D", html: "(4) saja" },
                { id: "OPT_E", html: "(1), (2), (3), dan (4)" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah semua target ke mililiter ($1\\text{ L} = 1.000\\text{ ml}$).</li>" +
                  '<li><strong>(1) <span class="text-red-600 font-bold">Benar</span>:</strong> $5(350) + 2(220) = 1.750 + 440 = 2.190\\text{ ml} &lt; 2.300\\text{ ml}$ (memang belum terpenuhi).</li>' +
                  '<li><strong>(2) <span class="text-red-600 font-bold">Salah</span>:</strong> $7(350) = 2.450\\text{ ml} &lt; 3.200\\text{ ml}$ (belum terpenuhi).</li>' +
                  '<li><strong>(3) <span class="text-red-600 font-bold">Benar</span>:</strong> $5(220) + 5(160) = 1.100 + 800 = 1.900\\text{ ml}$ (pas target Eni!).</li>' +
                  '<li><strong>(4) <span class="text-red-600 font-bold">Salah</span>:</strong> $\\text{Cecep} + \\text{Deni} = 5.200\\text{ ml}$, sedangkan $16(350) = 5.600\\text{ ml}$. Jadi benar <span class="text-red-600 font-bold">(1) dan (3) (Opsi B)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 15 -> W3-PM-L3-03 (Bervarian A & B + INLINE SVG Diagram Lingkaran Ganda)
        {
          item_id: "W3-PM-L3-03",
          level: 3,
          topik: "Data & Ketidakpastian",
          subtopik: "Rasio Diagram Lingkaran Ganda",
          format: "PG_5",
          t_min: 10,
          t_soft: 80,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 10)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Perbandingan koleksi buku perpustakaan (Novel, Komik, dan Ilmu Pengetahuan) disajikan dalam diagram lingkaran ganda berikut. Juring arsir (Ilmu Pengetahuan) diperinci pada lingkaran kecil menjadi Ekonomi ($60^\\circ$), Sains ($25\\%$), dan Sejarah.</p>" +
                svgNo15(120, 200, 60) +
                "<p>Diketahui buku Sejarah ada sebanyak $70$ buah. Perbandingan banyaknya buku Komik dan buku Ekonomi adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$21 : 1$" },
                { id: "OPT_B", html: "$18 : 1$" },
                { id: "OPT_C", html: "$12 : 1$" },
                { id: "OPT_D", html: "$21 : 2$" },
                { id: "OPT_E", html: "$9 : 1$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lihat rasio lingkaran besar: sudut Ilmu Pengetahuan ($\\text{IP}$) $= 360^\\circ - 320^\\circ = 40^\\circ$, sehingga <span class="text-red-600 font-bold">$\\text{Komik} = \\frac{120^\\circ}{40^\\circ} = 3 \\times \\text{IP}$</span>.</li>' +
                  '<li>Lihat lingkaran kecil: <span class="text-red-600 font-bold">$\\text{Ekonomi} = \\frac{60^\\circ}{360^\\circ} = \\frac{1}{6} \\times \\text{IP}$</span> (tidak perlu hitung $70$-nya dulu!).</li>' +
                  '<li>Bandingkan langsung: $\\text{Komik} : \\text{Ekonomi} = 3 : \\frac{1}{6} =$ <span class="text-red-600 font-bold">$18 : 1$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Perbandingan koleksi buku perpustakaan (Novel, Komik, dan Ilmu Pengetahuan) disajikan dalam diagram lingkaran ganda berikut. Juring arsir (Ilmu Pengetahuan) diperinci pada lingkaran kecil menjadi Ekonomi ($90^\\circ$), Sains ($25\\%$), dan Sejarah.</p>" +
                svgNo15(150, 170, 90) +
                "<p>Diketahui buku Sejarah ada sebanyak $60$ buah. Perbandingan banyaknya buku Komik dan buku Ekonomi adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$18 : 1$" },
                { id: "OPT_B", html: "$15 : 1$" },
                { id: "OPT_C", html: "$12 : 1$" },
                { id: "OPT_D", html: "$10 : 1$" },
                { id: "OPT_E", html: "$9 : 1$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lihat rasio lingkaran besar: sudut Ilmu Pengetahuan ($\\text{IP}$) $= 360^\\circ - (150^\\circ + 170^\\circ) = 40^\\circ$, sehingga <span class="text-red-600 font-bold">$\\text{Komik} = \\frac{150^\\circ}{40^\\circ} = \\frac{15}{4} \\times \\text{IP}$</span>.</li>' +
                  '<li>Lihat lingkaran kecil: <span class="text-red-600 font-bold">$\\text{Ekonomi} = \\frac{90^\\circ}{360^\\circ} = \\frac{1}{4} \\times \\text{IP}$</span>.</li>' +
                  '<li>Bandingkan langsung: $\\text{Komik} : \\text{Ekonomi} = \\frac{15}{4} : \\frac{1}{4} =$ <span class="text-red-600 font-bold">$15 : 1$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 16 -> W3-PM-L3-04 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W3-PM-L3-04",
          level: 3,
          topik: "Data & Ketidakpastian",
          subtopik: "Menghitung Selisih Diagram Lingkaran Ganda",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 80,
          shuffle: false,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 11)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah perpustakaan memiliki tiga kategori koleksi: Novel ($200^\\circ$), Komik ($120^\\circ$), dan sisanya Ilmu Pengetahuan ($40^\\circ$). Kategori Ilmu Pengetahuan diperinci lagi ke dalam lingkaran kecil menjadi Ekonomi ($60^\\circ$), Sains ($25\\%$), dan sisanya Sejarah. Jika banyak buku Sejarah adalah $70$ buah, berapakah selisih banyaknya buku Novel dan buku Ilmu Pengetahuan? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("480"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Di lingkaran kecil: Sains $= 25\\% = 90^\\circ$, Ekonomi $= 60^\\circ \\implies$ sudut Sejarah $= 360^\\circ - 150^\\circ = 210^\\circ$ ($\\frac{7}{12}$ dari $\\text{IP}$).</li>' +
                  '<li>Cari total Ilmu Pengetahuan: $\\text{IP} = \\frac{12}{7} \\times 70 =$ <span class="text-red-600 font-bold">$120$ buah</span>.</li>' +
                  '<li>Karena $\\text{IP} = 40^\\circ$ dan $\\text{Novel} = 200^\\circ$, maka $\\text{Novel} = 5 \\times 120 =$ <span class="text-red-600 font-bold">$600$ buah</span>.</li>' +
                  '<li>Selisih $\\text{Novel} - \\text{IP} = 600 - 120 =$ <span class="text-red-600 font-bold">$480$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sebuah perpustakaan memiliki tiga kategori koleksi: Novel ($200^\\circ$), Komik ($120^\\circ$), dan sisanya Ilmu Pengetahuan ($40^\\circ$). Kategori Ilmu Pengetahuan diperinci lagi ke dalam lingkaran kecil menjadi Ekonomi ($60^\\circ$), Sains ($25\\%$), dan sisanya Sejarah. Jika banyak buku Sejarah adalah $105$ buah, berapakah selisih banyaknya buku Novel dan buku Ilmu Pengetahuan? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("720"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Di lingkaran kecil: Sains $= 25\\% = 90^\\circ$, Ekonomi $= 60^\\circ \\implies$ sudut Sejarah $= 360^\\circ - 150^\\circ = 210^\\circ$ ($\\frac{7}{12}$ dari $\\text{IP}$).</li>' +
                  '<li>Cari total Ilmu Pengetahuan: $\\text{IP} = \\frac{12}{7} \\times 105 =$ <span class="text-red-600 font-bold">$180$ buah</span>.</li>' +
                  '<li>Karena $\\text{IP} = 40^\\circ$ dan $\\text{Novel} = 200^\\circ$, maka $\\text{Novel} = 5 \\times 180 =$ <span class="text-red-600 font-bold">$900$ buah</span>.</li>' +
                  '<li>Selisih $\\text{Novel} - \\text{IP} = 900 - 180 =$ <span class="text-red-600 font-bold">$720$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 17 -> W3-PM-L3-05 (Bervarian A & B)
        {
          item_id: "W3-PM-L3-05",
          level: 3,
          topik: "Geometri & Pengukuran",
          subtopik: "Luas Daerah Sisa Ubin Utuh",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 13)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Lantai suatu gedung penyimpanan berbentuk persegi panjang dengan ukuran $6{,}5\\text{ m} \\times 6\\text{ m}$ akan dipasang ubin persegi berukuran $60\\text{ cm} \\times 60\\text{ cm}$ (pemotongan ubin diperbolehkan). Luas minimal daerah lantai yang tidak terpasang ubin utuh adalah ... $\\text{m}^2$.</p>",
              options: [
                { id: "OPT_A", html: "$1$" },
                { id: "OPT_B", html: "$2$" },
                { id: "OPT_C", html: "$3$" },
                { id: "OPT_D", html: "$4$" },
                { id: "OPT_E", html: "$5$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah dimensi ke cm: panjang $= 650\\text{ cm}$, lebar $= 600\\text{ cm}$, ubin $= 60\\text{ cm}$.</li>" +
                  '<li>Cek ubin utuh di tiap sisi: sisi $600\\text{ cm}$ muat pas $10$ ubin; sisi $650\\text{ cm}$ muat $\\lfloor 650/60 \\rfloor = 10$ ubin ($600\\text{ cm}$), <span class="text-red-600 font-bold">tersisa jalur selebar $50\\text{ cm} = 0{,}5\\text{ m}$</span>.</li>' +
                  '<li>Luas jalur yang butuh ubin potongan $= 0{,}5\\text{ m} \\times 6\\text{ m} =$ <span class="text-red-600 font-bold">$3\\text{ m}^2$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Lantai suatu gedung penyimpanan berbentuk persegi panjang dengan ukuran $6{,}4\\text{ m} \\times 5\\text{ m}$ akan dipasang ubin persegi berukuran $50\\text{ cm} \\times 50\\text{ cm}$ (pemotongan ubin diperbolehkan). Luas minimal daerah lantai yang tidak terpasang ubin utuh adalah ... $\\text{m}^2$.</p>",
              options: [
                { id: "OPT_A", html: "$1$" },
                { id: "OPT_B", html: "$2$" },
                { id: "OPT_C", html: "$3$" },
                { id: "OPT_D", html: "$4$" },
                { id: "OPT_E", html: "$5$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah dimensi ke cm: panjang $= 640\\text{ cm}$, lebar $= 500\\text{ cm}$, ubin $= 50\\text{ cm}$.</li>" +
                  '<li>Cek ubin utuh di tiap sisi: sisi $500\\text{ cm}$ muat pas $10$ ubin; sisi $640\\text{ cm}$ muat $\\lfloor 640/50 \\rfloor = 12$ ubin ($600\\text{ cm}$), <span class="text-red-600 font-bold">tersisa jalur selebar $40\\text{ cm} = 0{,}4\\text{ m}$</span>.</li>' +
                  '<li>Luas jalur yang butuh ubin potongan $= 0{,}4\\text{ m} \\times 5\\text{ m} =$ <span class="text-red-600 font-bold">$2\\text{ m}^2$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 18 -> W3-PM-L3-06 (Bervarian A & B)
        {
          item_id: "W3-PM-L3-06",
          level: 3,
          topik: "Geometri & Pengukuran",
          subtopik: "Biaya Minimal Pembelian Ubin",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 14)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Lantai suatu gedung penyimpanan berukuran $6{,}5\\text{ m} \\times 6\\text{ m}$ akan dipasang ubin berukuran $60\\text{ cm} \\times 60\\text{ cm}$ (pemotongan ubin diperbolehkan). Satu lusin ubin ($12$ buah) dijual dengan harga $\\text{Rp}540.000{,}00$ dan tidak dapat dibeli satuan. Biaya minimal yang diperlukan untuk membeli ubin yang dapat menutupi seluruh lantai adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}4.500.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}4.950.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}5.200.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}5.350.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}5.400.000{,}00$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung kebutuhan ubin: bagian utuh ($600 \\times 600\\text{ cm}$) butuh $10 \\times 10 = 100$ ubin, dan sisa jalur $50 \\times 600\\text{ cm}$ butuh $10$ ubin potongan $\\rightarrow$ total $110$ ubin (secara luas minimal $\\lceil 39 / 0{,}36 \\rceil = 109$ ubin).</li>" +
                  '<li>Karena wajib beli per lusin ($12$ ubin): $\\frac{110}{12} \\approx 9{,}17 \\implies$ <span class="text-red-600 font-bold">wajib beli $10$ lusin</span> ($120$ ubin).</li>' +
                  '<li>Biaya minimal $= 10 \\times 540.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}5.400.000{,}00$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Lantai suatu gedung penyimpanan berukuran $6{,}5\\text{ m} \\times 6\\text{ m}$ akan dipasang ubin berukuran $60\\text{ cm} \\times 60\\text{ cm}$ (pemotongan ubin diperbolehkan). Satu lusin ubin ($12$ buah) dijual dengan harga $\\text{Rp}480.000{,}00$ dan tidak dapat dibeli satuan. Biaya minimal yang diperlukan untuk membeli ubin yang dapat menutupi seluruh lantai adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}4.000.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}4.320.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}4.560.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}4.680.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}4.800.000{,}00$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung kebutuhan ubin: bagian utuh ($600 \\times 600\\text{ cm}$) butuh $100$ ubin, dan sisa jalur $50 \\times 600\\text{ cm}$ butuh $10$ ubin potongan $\\rightarrow$ total $110$ ubin (secara luas minimal $\\lceil 39 / 0{,}36 \\rceil = 109$ ubin).</li>" +
                  '<li>Karena wajib beli per lusin ($12$ ubin): $\\frac{110}{12} \\approx 9{,}17 \\implies$ <span class="text-red-600 font-bold">wajib beli $10$ lusin</span> ($120$ ubin).</li>' +
                  '<li>Biaya minimal $= 10 \\times 480.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}4.800.000{,}00$</span>.</li>' +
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
        // No. 19 -> W3-PM-L4-01 (Bervarian A & B + INLINE SVG)
        {
          item_id: "W3-PM-L4-01",
          level: 4,
          topik: "Geometri & Pengukuran",
          subtopik: "Volume Limas Terpancung (Kap Lampu)",
          format: "PG_5",
          t_min: 10,
          t_soft: 100,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 17)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sarah merancang kap lampu berbentuk limas persegi yang dipotong sejajar alas (Bagian II) seperti pada gambar berikut. Panjang rusuk alas bawah $AB = 36\\text{ cm}$, panjang rusuk tegak limas kecil (Bagian I) $10\\text{ cm}$, dan panjang rusuk miring kap lampu (Bagian II) $AE = 20\\text{ cm}$.</p>" +
                svgNo19("36 cm", "10 cm", "20 cm") +
                "<p>Volume kap lampu (Bagian II) yang dibuat Sarah adalah ... $\\text{cm}^3$.</p>",
              options: [
                { id: "OPT_A", html: "$2.496\\sqrt{7}$" },
                { id: "OPT_B", html: "$1.682\\sqrt{7}$" },
                { id: "OPT_C", html: "$1.482$" },
                { id: "OPT_D", html: "$936\\sqrt{7}$" },
                { id: "OPT_E", html: "$1.028$" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Rusuk tegak limas utuh $= 10 + 20 = 30\\text{ cm}$. Setengah diagonal alas $= \\frac{1}{2}(36\\sqrt{2}) = 18\\sqrt{2}\\text{ cm}$.</li>" +
                  '<li>Cari tinggi limas utuh: $t = \\sqrt{30^2 - (18\\sqrt{2})^2} = \\sqrt{900 - 648} = \\sqrt{252} =$ <span class="text-red-600 font-bold">$6\\sqrt{7}\\text{ cm}$</span>.</li>' +
                  "<li>Volume limas utuh $= \\frac{1}{3} \\times 36^2 \\times 6\\sqrt{7} = 2.592\\sqrt{7}\\text{ cm}^3$.</li>" +
                  '<li>Trik kesebangunan: rasio rusuk atas : utuh $= 10 : 30 = \\frac{1}{3} \\implies$ rasio volume atas $= \\left(\\frac{1}{3}\\right)^3 = \\frac{1}{27}$. Maka $V_{\\text{kap}} = \\frac{26}{27} \\times 2.592\\sqrt{7} =$ <span class="text-red-600 font-bold">$2.496\\sqrt{7}$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sarah merancang kap lampu berbentuk limas persegi yang dipotong sejajar alas (Bagian II) seperti pada gambar berikut. Panjang rusuk alas bawah $AB = 18\\text{ cm}$, panjang rusuk tegak limas kecil (Bagian I) $5\\text{ cm}$, dan panjang rusuk miring kap lampu (Bagian II) $AE = 10\\text{ cm}$.</p>" +
                svgNo19("18 cm", "5 cm", "10 cm") +
                "<p>Volume kap lampu (Bagian II) yang dibuat Sarah adalah ... $\\text{cm}^3$.</p>",
              options: [
                { id: "OPT_A", html: "$312\\sqrt{7}$" },
                { id: "OPT_B", html: "$210\\sqrt{7}$" },
                { id: "OPT_C", html: "$324\\sqrt{7}$" },
                { id: "OPT_D", html: "$156\\sqrt{7}$" },
                { id: "OPT_E", html: "$108\\sqrt{7}$" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Rusuk tegak limas utuh $= 5 + 10 = 15\\text{ cm}$. Setengah diagonal alas $= \\frac{1}{2}(18\\sqrt{2}) = 9\\sqrt{2}\\text{ cm}$.</li>" +
                  '<li>Cari tinggi limas utuh: $t = \\sqrt{15^2 - (9\\sqrt{2})^2} = \\sqrt{225 - 162} = \\sqrt{63} =$ <span class="text-red-600 font-bold">$3\\sqrt{7}\\text{ cm}$</span>.</li>' +
                  "<li>Volume limas utuh $= \\frac{1}{3} \\times 18^2 \\times 3\\sqrt{7} = 324\\sqrt{7}\\text{ cm}^3$.</li>" +
                  '<li>Trik kesebangunan: rasio rusuk atas : utuh $= 5 : 15 = \\frac{1}{3} \\implies$ rasio volume atas $= \\left(\\frac{1}{3}\\right)^3 = \\frac{1}{27}$. Maka $V_{\\text{kap}} = \\frac{26}{27} \\times 324\\sqrt{7} =$ <span class="text-red-600 font-bold">$312\\sqrt{7}$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 20 -> W3-PM-L4-02 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W3-PM-L4-02",
          level: 4,
          topik: "Geometri & Pengukuran",
          subtopik: "Luas Kain Penutup Kap Lampu",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 95,
          shuffle: false,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 19)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Mengacu pada rancangan kap lampu limas persegi terpancung (alas bawah persegi $36\\text{ cm}$, rusuk tegak Bagian I $10\\text{ cm}$, dan rusuk miring Bagian II $20\\text{ cm}$), kain hanya dipasang menutupi keempat sisi tegaknya (alas bawah dan tutup atas dibiarkan terbuka). Berapakah luas kain (dalam $\\text{cm}^2$) yang diperlukan Sarah? <em>(Ketik hanya angka bulat tanpa titik atau satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("1536"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Dari rasio kesebangunan $\\frac{10}{30} = \\frac{1}{3}$, panjang sisi atas $EF = \\frac{1}{3} \\times 36 = 12\\text{ cm}$.</li>" +
                  '<li>Cari tinggi sisi tegak limas utuh (sisi miring $30$, setengah alas $18$): <span class="text-red-600 font-bold">$t_{\\text{sisi}} = \\sqrt{30^2 - 18^2} = \\sqrt{576} = 24\\text{ cm}$</span>.</li>' +
                  "<li>Maka tinggi trapesium kap lampu $= \\frac{2}{3} \\times 24 = 16\\text{ cm}$.</li>" +
                  '<li>Luas $4$ trapesium $= 4 \\times \\frac{36 + 12}{2} \\times 16 = 4 \\times 24 \\times 16 =$ <span class="text-red-600 font-bold">$1536$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Mengacu pada rancangan kap lampu limas persegi terpancung (alas bawah persegi $18\\text{ cm}$, rusuk tegak Bagian I $5\\text{ cm}$, dan rusuk miring Bagian II $10\\text{ cm}$), kain hanya dipasang menutupi keempat sisi tegaknya (alas bawah dan tutup atas dibiarkan terbuka). Berapakah luas kain (dalam $\\text{cm}^2$) yang diperlukan Sarah? <em>(Ketik hanya angka bulat tanpa titik atau satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("384"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Dari rasio kesebangunan $\\frac{5}{15} = \\frac{1}{3}$, panjang sisi atas $EF = \\frac{1}{3} \\times 18 = 6\\text{ cm}$.</li>" +
                  '<li>Cari tinggi sisi tegak limas utuh (sisi miring $15$, setengah alas $9$): <span class="text-red-600 font-bold">$t_{\\text{sisi}} = \\sqrt{15^2 - 9^2} = \\sqrt{144} = 12\\text{ cm}$</span>.</li>' +
                  "<li>Maka tinggi trapesium kap lampu $= \\frac{2}{3} \\times 12 = 8\\text{ cm}$.</li>" +
                  '<li>Luas $4$ trapesium $= 4 \\times \\frac{18 + 6}{2} \\times 8 = 4 \\times 12 \\times 8 =$ <span class="text-red-600 font-bold">$384$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 21 -> W3-PM-L4-03 (Bervarian A & B)
        {
          item_id: "W3-PM-L4-03",
          level: 4,
          topik: "Geometri & Pengukuran",
          subtopik: "Biaya Cat Kain Kap Lampu",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PM No. 20)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sarah hendak mengecat seluruh sisi luar kain penutup kap lampu yang luasnya $1.536\\text{ cm}^2$. Jika harga satu kaleng cat adalah $\\text{Rp}20.000{,}00$ dan satu kaleng hanya cukup untuk mengecat luas maksimal $50\\text{ cm}^2$, besar pengeluaran minimal Sarah untuk membeli cat adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}480.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}540.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}600.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}620.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}640.000{,}00$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung jumlah kaleng cat: $\\frac{1.536}{50} = 30{,}72$ kaleng.</li>" +
                  '<li>Karena kaleng tidak bisa dibeli eceran, bulatkan ke atas menjadi <span class="text-red-600 font-bold">$31$ kaleng</span> (jangan dibulatkan ke bawah jadi $30$!).</li>' +
                  '<li>Total biaya $= 31 \\times \\text{Rp}20.000{,}00 =$ <span class="text-red-600 font-bold">$\\text{Rp}620.000{,}00$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sarah hendak mengecat seluruh sisi luar kain penutup kap lampu yang luasnya $1.536\\text{ cm}^2$. Jika harga satu kaleng cat adalah $\\text{Rp}25.000{,}00$ dan satu kaleng hanya cukup untuk mengecat luas maksimal $60\\text{ cm}^2$, besar pengeluaran minimal Sarah untuk membeli cat adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}600.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}625.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}640.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}650.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}675.000{,}00$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung jumlah kaleng cat: $\\frac{1.536}{60} = 25{,}6$ kaleng.</li>" +
                  '<li>Karena kaleng tidak bisa dibeli eceran, bulatkan ke atas menjadi <span class="text-red-600 font-bold">$26$ kaleng</span> (jangan dibulatkan ke bawah jadi $25$!).</li>' +
                  '<li>Total biaya $= 26 \\times \\text{Rp}25.000{,}00 =$ <span class="text-red-600 font-bold">$\\text{Rp}650.000{,}00$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 22 -> W3-PM-L4-04 (Non-Varian — PGK_TABEL Benar/Salah)
        {
          item_id: "W3-PM-L4-04",
          level: 4,
          topik: "Bilangan & Pengukuran",
          subtopik: "Evaluasi Kecukupan Galon Air",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 90,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 6)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Kebutuhan air minum total keluarga Bu Ani sesuai anjuran Kementerian Kesehatan adalah $12{,}6\\text{ liter/hari}$. Bu Ani selalu membeli galon air minum berisi $19\\text{ liter}$.</p>" +
                "<p>Tentukan apakah setiap pernyataan berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Satu galon mencukupi kebutuhan air minum keluarga Bu Ani dalam satu hari."
                },
                {
                  id: "R2",
                  html: "Empat galon tidak mencukupi kebutuhan air minum keluarga Bu Ani selama $5$ hari."
                },
                {
                  id: "R3",
                  html: "Untuk memenuhi kebutuhan keluarganya selama seminggu ($7$ hari), Bu Ani harus menyiapkan paling sedikit $5$ galon."
                },
                {
                  id: "R4",
                  html: "Selama $10$ hari, persediaan $6$ galon masih kurang sebesar $12\\text{ liter}$."
                }
              ],
              ansB64: _e("1B-2S-3B-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> $1\\text{ galon} = 19\\text{ L} &gt; 12{,}6\\text{ L}$ (cukup).</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Salah</span>):</strong> $4\\text{ galon} = 76\\text{ L}$, sedangkan $5$ hari cuma butuh $5 \\times 12{,}6 = 63\\text{ L}$ (justru cukup!).</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> $7\\text{ hari} = 88{,}2\\text{ L}$; karena $4$ galon ($76\\text{ L}$) kurang, minimal butuh <span class="text-red-600 font-bold">$5$ galon</span> ($95\\text{ L}$).</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> $10\\text{ hari} = 126\\text{ L}$, sedangkan $6$ galon $= 114\\text{ L} \\implies$ kurang $126 - 114 = 12\\text{ L}$.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 23 -> W3-PM-L4-05 (Non-Varian — PGK_TABEL Mungkin/Tidak Mungkin)
        {
          item_id: "W3-PM-L4-05",
          level: 4,
          topik: "Geometri & Pengukuran",
          subtopik: "Evaluasi Ukuran Ubin Tanpa Potong",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Lantai gedung penyimpanan berukuran $6{,}5\\text{ m} \\times 6\\text{ m}$ akan dipasang ubin persegi baru tanpa melakukan pemotongan ubin sama sekali.</p>" +
                "<p>Tentukan apakah setiap ukuran ubin berikut <strong>MUNGKIN</strong> atau <strong>TIDAK MUNGKIN</strong> digunakan!</p>",
              colLabels: ["Mungkin", "Tidak Mungkin"],
              colCodes: ["M", "T"],
              rows: [
                { id: "R1", html: "Ukuran ubin yang digunakan adalah $30\\text{ cm} \\times 30\\text{ cm}$." },
                { id: "R2", html: "Ukuran ubin yang digunakan adalah $40\\text{ cm} \\times 40\\text{ cm}$." },
                { id: "R3", html: "Ukuran ubin yang digunakan adalah $50\\text{ cm} \\times 50\\text{ cm}$." },
                { id: "R4", html: "Ukuran ubin yang digunakan adalah $25\\text{ cm} \\times 25\\text{ cm}$." }
              ],
              ansB64: _e("1T-2T-3M-4M"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ubah lantai ke cm: $650\\text{ cm} \\times 600\\text{ cm}$. Cari <span class="text-red-600 font-bold">$\\text{FPB}(650, 600) = 50\\text{ cm}$</span>.</li>' +
                  '<li>Ukuran ubin persegi yang mungkin <span class="text-red-600 font-bold">HANYA faktor dari $50$</span> ($1, 2, 5, 10, 25, 50$).</li>' +
                  '<li>Maka <span class="text-red-600 font-bold">$30$ &amp; $40$ Tidak Mungkin</span> (tidak membagi habis $650$), sedangkan <span class="text-red-600 font-bold">$50$ ($13 \\times 12$) &amp; $25$ ($26 \\times 24$) Mungkin</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 24 -> W3-PM-L4-06 (Bervarian A & B)
        {
          item_id: "W3-PM-L4-06",
          level: 4,
          topik: "Aljabar & Pemodelan",
          subtopik: "Optimasi Jumlah Barang Terbanyak",
          format: "PG_5",
          t_min: 10,
          t_soft: 90,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PM No. 4)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Di kantin sekolah, harga sebuah buku tulis $\\text{Rp}10.000{,}00$, sebuah pensil $\\text{Rp}5.000{,}00$, dan sebuah pulpen $\\text{Rp}2.000{,}00$. Raka memiliki uang sebesar $\\text{Rp}36.000{,}00$ dan ingin membelanjakannya hingga tepat habis tanpa sisa, dengan syarat ia wajib membeli minimal $1$ buah dari setiap jenis barang. Berapakah banyak maksimal total barang yang dapat dibeli Raka?</p>",
              options: [
                { id: "OPT_A", html: "$9$ barang" },
                { id: "OPT_B", html: "$10$ barang" },
                { id: "OPT_C", html: "$11$ barang" },
                { id: "OPT_D", html: "$12$ barang" },
                { id: "OPT_E", html: "$13$ barang" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Persamaan anggaran (dalam ribuan): $10b + 5p + 2u = 36$ dengan syarat $b, p, u \\ge 1$.</li>" +
                  '<li>Cek paritas (genap/ganjil): $10b$, $2u$, dan $36$ semuanya genap $\\implies$ <span class="text-red-600 font-bold">$5p$ wajib genap, sehingga minimal $p = 2$</span>!</li>' +
                  "<li>Agar total barang maksimal, tekan barang mahal ke minimal ($b = 1, p = 2 \\implies 10 + 10 = 20$), lalu sisanya ($16$) dibelikan pulpen termurah: $u = \\frac{16}{2} = 8$.</li>" +
                  '<li>Total maksimal $= 1 + 2 + 8 =$ <span class="text-red-600 font-bold">$11$ barang</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Di kantin sekolah, harga sebuah buku tulis $\\text{Rp}10.000{,}00$, sebuah pensil $\\text{Rp}5.000{,}00$, dan sebuah pulpen $\\text{Rp}2.000{,}00$. Raka memiliki uang sebesar $\\text{Rp}40.000{,}00$ dan ingin membelanjakannya hingga tepat habis tanpa sisa, dengan syarat ia wajib membeli minimal $1$ buah dari setiap jenis barang. Berapakah banyak maksimal total barang yang dapat dibeli Raka?</p>",
              options: [
                { id: "OPT_A", html: "$11$ barang" },
                { id: "OPT_B", html: "$12$ barang" },
                { id: "OPT_C", html: "$13$ barang" },
                { id: "OPT_D", html: "$14$ barang" },
                { id: "OPT_E", html: "$15$ barang" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Persamaan anggaran (dalam ribuan): $10b + 5p + 2u = 40$ dengan syarat $b, p, u \\ge 1$.</li>" +
                  '<li>Cek paritas (genap/ganjil): $10b$, $2u$, dan $40$ semuanya genap $\\implies$ <span class="text-red-600 font-bold">$5p$ wajib genap, sehingga minimal $p = 2$</span>!</li>' +
                  "<li>Agar total barang maksimal, tekan barang mahal ke minimal ($b = 1, p = 2 \\implies 10 + 10 = 20$), lalu sisanya ($20$) dibelikan pulpen termurah: $u = \\frac{20}{2} = 10$.</li>" +
                  '<li>Total maksimal $= 1 + 2 + 10 =$ <span class="text-red-600 font-bold">$13$ barang</span>.</li>' +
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
        // No. 25 -> W3-PM-L5-01 (Bervarian A & B + INLINE SVG)
        {
          item_id: "W3-PM-L5-01",
          level: 5,
          topik: "Geometri & Pengukuran",
          subtopik: "Rasio Volume Pemotongan Limas",
          format: "PG_5",
          t_min: 10,
          t_soft: 95,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PM No. 17)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah limas persegi utuh $T.ABCD$ dipotong sejajar alas sehingga panjang rusuk tegak limas kecil di bagian atas adalah $12\\text{ cm}$ dan panjang rusuk miring bagian bawah (kap lampu) adalah $18\\text{ cm}$.</p>" +
                svgNo25("12 cm", "18 cm") +
                "<p>Jika volume limas kecil di bagian atas adalah $160\\text{ cm}^3$, berapakah volume bagian bawah (kap lampu) tersebut?</p>",
              options: [
                { id: "OPT_A", html: "$1.250\\text{ cm}^3$" },
                { id: "OPT_B", html: "$1.840\\text{ cm}^3$" },
                { id: "OPT_C", html: "$2.160\\text{ cm}^3$" },
                { id: "OPT_D", html: "$2.340\\text{ cm}^3$" },
                { id: "OPT_E", html: "$2.500\\text{ cm}^3$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cari rasio panjang limas atas terhadap limas utuh: $k = \\frac{12}{12 + 18} = \\frac{12}{30} = \\frac{2}{5}$.</li>" +
                  '<li>Ingat sifat kesebangunan ruang: <span class="text-red-600 font-bold">rasio volume $= k^3 = \\left(\\frac{2}{5}\\right)^3 = \\frac{8}{125}$</span>.</li>' +
                  "<li>Hitung volume limas utuh: $V_{\\text{utuh}} = \\frac{125}{8} \\times 160 = 2.500\\text{ cm}^3$.</li>" +
                  '<li>Jangan lupa kurangi bagian atas (jebakan $2.500\\text{ cm}^3$!): $V_{\\text{bawah}} = 2.500 - 160 =$ <span class="text-red-600 font-bold">$2.340\\text{ cm}^3$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sebuah limas persegi utuh $T.ABCD$ dipotong sejajar alas sehingga panjang rusuk tegak limas kecil di bagian atas adalah $10\\text{ cm}$ dan panjang rusuk miring bagian bawah (kap lampu) adalah $15\\text{ cm}$.</p>" +
                svgNo25("10 cm", "15 cm") +
                "<p>Jika volume limas kecil di bagian atas adalah $80\\text{ cm}^3$, berapakah volume bagian bawah (kap lampu) tersebut?</p>",
              options: [
                { id: "OPT_A", html: "$625\\text{ cm}^3$" },
                { id: "OPT_B", html: "$920\\text{ cm}^3$" },
                { id: "OPT_C", html: "$1.080\\text{ cm}^3$" },
                { id: "OPT_D", html: "$1.170\\text{ cm}^3$" },
                { id: "OPT_E", html: "$1.250\\text{ cm}^3$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cari rasio panjang limas atas terhadap limas utuh: $k = \\frac{10}{10 + 15} = \\frac{10}{25} = \\frac{2}{5}$.</li>" +
                  '<li>Ingat sifat kesebangunan ruang: <span class="text-red-600 font-bold">rasio volume $= k^3 = \\left(\\frac{2}{5}\\right)^3 = \\frac{8}{125}$</span>.</li>' +
                  "<li>Hitung volume limas utuh: $V_{\\text{utuh}} = \\frac{125}{8} \\times 80 = 1.250\\text{ cm}^3$.</li>" +
                  '<li>Jangan lupa kurangi bagian atas (jebakan $1.250\\text{ cm}^3$!): $V_{\\text{bawah}} = 1.250 - 80 =$ <span class="text-red-600 font-bold">$1.170\\text{ cm}^3$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 26 -> W3-PM-L5-02 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W3-PM-L5-02",
          level: 5,
          topik: "Data & Ketidakpastian",
          subtopik: "Perubahan Proporsi Diagram Lingkaran",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 90,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PM No. 9-12)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Pada rincian kategori buku Ilmu Pengetahuan di sebuah perpustakaan (total $120$ buku), terdapat $20$ buku Ekonomi, $30$ buku Sains, dan $70$ buku Sejarah. Perpustakaan tersebut berencana membeli sejumlah buku Ekonomi baru sehingga persentase buku Sejarah pada kategori Ilmu Pengetahuan turun menjadi tepat $50\\%$. Berapakah banyak buku Ekonomi baru yang harus dibeli? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("20"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Banyak buku Sejarah tidak berubah ($70$ buah), yang bertambah hanya total kategori Ilmu Pengetahuan ($120 + x$).</li>" +
                  '<li>Susun persamaan target $50\\%$: <span class="text-red-600 font-bold">$\\frac{70}{120 + x} = \\frac{50}{100} = \\frac{1}{2}$</span>.</li>' +
                  '<li>Kalikan silang: $120 + x = 140 \\implies x =$ <span class="text-red-600 font-bold">$20$ buku</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Pada rincian kategori buku Ilmu Pengetahuan di sebuah perpustakaan (total $120$ buku), terdapat $20$ buku Ekonomi, $30$ buku Sains, dan $70$ buku Sejarah. Perpustakaan tersebut berencana membeli sejumlah buku Ekonomi baru sehingga persentase buku Sejarah pada kategori Ilmu Pengetahuan turun menjadi tepat $40\\%$. Berapakah banyak buku Ekonomi baru yang harus dibeli? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("55"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Banyak buku Sejarah tidak berubah ($70$ buah), yang bertambah hanya total kategori Ilmu Pengetahuan ($120 + x$).</li>" +
                  '<li>Susun persamaan target $40\\%$: <span class="text-red-600 font-bold">$\\frac{70}{120 + x} = \\frac{40}{100} = \\frac{2}{5}$</span>.</li>' +
                  '<li>Kalikan silang: $120 + x = \\frac{70 \\times 5}{2} = 175 \\implies x = 175 - 120 =$ <span class="text-red-600 font-bold">$55$ buku</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 27 -> W3-PM-L5-03 (Bervarian A & B)
        {
          item_id: "W3-PM-L5-03",
          level: 5,
          topik: "Geometri & Pengukuran",
          subtopik: "Perbandingan Biaya Dua Jenis Ubin",
          format: "PG_5",
          t_min: 10,
          t_soft: 100,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PM No. 14 & No. 16)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Lantai gedung berukuran $6{,}5\\text{ m} \\times 6\\text{ m}$ akan dipasang ubin dengan dua alternatif pilihan pembelian:</p>" +
                '<ul class="list-disc pl-5 space-y-1 my-2">' +
                  "<li><strong>Opsi A:</strong> Ubin $60\\text{ cm} \\times 60\\text{ cm}$ seharga $\\text{Rp}540.000{,}00$ per lusin ($12$ ubin, wajib beli per lusin, pemotongan diperbolehkan).</li>" +
                  "<li><strong>Opsi B:</strong> Ubin $50\\text{ cm} \\times 50\\text{ cm}$ seharga $\\text{Rp}130.000{,}00$ per dus ($4$ ubin, wajib beli per dus, terpasang utuh tanpa potong).</li>" +
                "</ul>" +
                "<p>Berapakah besar penghematan biaya jika pengelola memilih opsi yang lebih murah?</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}260.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}330.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}390.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}420.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}450.000{,}00$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Biaya Opsi A: butuh $110$ ubin $\\rightarrow 10\\text{ lusin} \\times \\text{Rp}540.000 = \\text{Rp}5.400.000{,}00$.</li>" +
                  '<li>Biaya Opsi B: lantai $650 \\times 600\\text{ cm}$ muat pas $\\frac{650}{50} \\times \\frac{600}{50} = 13 \\times 12 = 156\\text{ ubin} =$ <span class="text-red-600 font-bold">$\\frac{156}{4} = 39$ dus</span>.</li>' +
                  "<li>Total Opsi B $= 39 \\times 130.000 = \\text{Rp}5.070.000{,}00$.</li>" +
                  '<li>Penghematan $= 5.400.000 - 5.070.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}330.000{,}00$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Lantai gedung berukuran $6{,}5\\text{ m} \\times 6\\text{ m}$ akan dipasang ubin dengan dua alternatif pilihan pembelian:</p>" +
                '<ul class="list-disc pl-5 space-y-1 my-2">' +
                  "<li><strong>Opsi A:</strong> Ubin $60\\text{ cm} \\times 60\\text{ cm}$ seharga $\\text{Rp}540.000{,}00$ per lusin ($12$ ubin, wajib beli per lusin, pemotongan diperbolehkan).</li>" +
                  "<li><strong>Opsi B:</strong> Ubin $50\\text{ cm} \\times 50\\text{ cm}$ seharga $\\text{Rp}125.000{,}00$ per dus ($4$ ubin, wajib beli per dus, terpasang utuh tanpa potong).</li>" +
                "</ul>" +
                "<p>Berapakah besar penghematan biaya jika pengelola memilih opsi yang lebih murah?</p>",
              options: [
                { id: "OPT_A", html: "$\\text{Rp}450.000{,}00$" },
                { id: "OPT_B", html: "$\\text{Rp}525.000{,}00$" },
                { id: "OPT_C", html: "$\\text{Rp}550.000{,}00$" },
                { id: "OPT_D", html: "$\\text{Rp}575.000{,}00$" },
                { id: "OPT_E", html: "$\\text{Rp}625.000{,}00$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Biaya Opsi A: butuh $110$ ubin $\\rightarrow 10\\text{ lusin} \\times \\text{Rp}540.000 = \\text{Rp}5.400.000{,}00$.</li>" +
                  '<li>Biaya Opsi B: lantai $650 \\times 600\\text{ cm}$ muat pas $\\frac{650}{50} \\times \\frac{600}{50} = 13 \\times 12 = 156\\text{ ubin} =$ <span class="text-red-600 font-bold">$\\frac{156}{4} = 39$ dus</span>.</li>' +
                  "<li>Total Opsi B $= 39 \\times 125.000 = \\text{Rp}4.875.000{,}00$.</li>" +
                  '<li>Penghematan $= 5.400.000 - 4.875.000 =$ <span class="text-red-600 font-bold">$\\text{Rp}525.000{,}00$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 28 -> W3-PM-L5-04 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W3-PM-L5-04",
          level: 5,
          topik: "Bilangan & Pengukuran",
          subtopik: "Kebutuhan Air dengan Tambahan Tamu",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 90,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PM No. 6 & No. 8)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Kebutuhan air minum keluarga Bu Ani adalah $12{,}6\\text{ liter/hari}$. Pada akhir pekan (Sabtu dan Minggu, selama $2$ hari), datang $2$ orang tamu yang masing-masing membutuhkan $2{,}9\\text{ liter/hari}$ dan $3{,}5\\text{ liter/hari}$. Jika Bu Ani hanya membeli galon $19\\text{ liter}$, berapakah jumlah minimal galon yang harus dibeli untuk mencukupi kebutuhan keluarga dan tamu selama seminggu penuh ($7$ hari) tersebut? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("6"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Kebutuhan keluarga $7$ hari $= 7 \\times 12{,}6 = 88{,}2\\text{ liter}$.</li>" +
                  "<li>Kebutuhan $2$ tamu selama $2$ hari $= 2 \\times (2{,}9 + 3{,}5) = 2 \\times 6{,}4 = 12{,}8\\text{ liter}$.</li>" +
                  '<li>Total kebutuhan $= 88{,}2 + 12{,}8 = 101{,}0\\text{ liter} \\implies \\frac{101}{19} \\approx 5{,}32 \\implies$ minimal <span class="text-red-600 font-bold">$6$ galon</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Kebutuhan air minum keluarga Bu Ani adalah $12{,}6\\text{ liter/hari}$. Pada minggu tersebut, datang $2$ orang tamu yang menginap selama $4$ hari dengan kebutuhan masing-masing $3{,}5\\text{ liter/hari}$ dan $3{,}9\\text{ liter/hari}$. Jika Bu Ani hanya membeli galon $19\\text{ liter}$, berapakah jumlah minimal galon yang harus dibeli untuk mencukupi kebutuhan keluarga dan tamu selama seminggu penuh ($7$ hari) tersebut? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("7"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Kebutuhan keluarga $7$ hari $= 7 \\times 12{,}6 = 88{,}2\\text{ liter}$.</li>" +
                  "<li>Kebutuhan $2$ tamu selama $4$ hari $= 4 \\times (3{,}5 + 3{,}9) = 4 \\times 7{,}4 = 29{,}6\\text{ liter}$.</li>" +
                  '<li>Total kebutuhan $= 88{,}2 + 29{,}6 = 117{,}8\\text{ liter} \\implies \\frac{117{,}8}{19} \\approx 6{,}20 \\implies$ minimal <span class="text-red-600 font-bold">$7$ galon</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 29 -> W3-PM-L5-05 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W3-PM-L5-05",
          level: 5,
          topik: "Geometri & Pengukuran",
          subtopik: "Optimasi Promo Cat Dua Sisi Kap Lampu",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 100,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PM No. 19-20)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sarah hendak mengecat sisi luar <strong>DAN</strong> sisi dalam kain penutup kap lampu (luas satu sisi kain $= 1.536\\text{ cm}^2$). Satu kaleng cat mampu mengecat maksimal $60\\text{ cm}^2$ dengan harga $\\text{Rp}20.000{,}00$ per kaleng. Toko cat memberikan promo &ldquo;Beli $10$ kaleng gratis $1$ kaleng&rdquo; (berlaku kelipatan). Berapakah biaya minimal yang harus dibayar Sarah dalam <strong>ribuan rupiah</strong>? <em>(Contoh: jika $\\text{Rp}500.000{,}00$, ketik hanya 500)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("960"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hati-hati kata kunci <span class="text-red-600 font-bold">sisi luar DAN sisi dalam</span>: total luas $= 2 \\times 1.536 = 3.072\\text{ cm}^2$.</li>' +
                  "<li>Total kaleng dibutuhkan $= \\lceil \\frac{3.072}{60} \\rceil = \\lceil 51{,}2 \\rceil = 52$ kaleng.</li>" +
                  '<li>Pakai promo &ldquo;beli $10$ dapat $11$&rdquo;: $4$ paket $= 44$ kaleng (bayar $40$) + beli sisa $8$ kaleng $= 52$ kaleng $\\implies$ <span class="text-red-600 font-bold">cukup bayar $48$ kaleng</span>!</li>' +
                  '<li>Biaya $= 48 \\times 20\\text{ ribu} =$ <span class="text-red-600 font-bold">$960$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sarah hendak mengecat sisi luar <strong>DAN</strong> sisi dalam kain penutup kap lampu (luas satu sisi kain $= 1.536\\text{ cm}^2$). Satu kaleng cat mampu mengecat maksimal $80\\text{ cm}^2$ dengan harga $\\text{Rp}25.000{,}00$ per kaleng. Toko cat memberikan promo &ldquo;Beli $10$ kaleng gratis $1$ kaleng&rdquo; (berlaku kelipatan). Berapakah biaya minimal yang harus dibayar Sarah dalam <strong>ribuan rupiah</strong>? <em>(Contoh: jika $\\text{Rp}500.000{,}00$, ketik hanya 500)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("900"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hati-hati kata kunci <span class="text-red-600 font-bold">sisi luar DAN sisi dalam</span>: total luas $= 2 \\times 1.536 = 3.072\\text{ cm}^2$.</li>' +
                  "<li>Total kaleng dibutuhkan $= \\lceil \\frac{3.072}{80} \\rceil = \\lceil 38{,}4 \\rceil = 39$ kaleng.</li>" +
                  '<li>Pakai promo &ldquo;beli $10$ dapat $11$&rdquo;: $3$ paket $= 33$ kaleng (bayar $30$) + beli sisa $6$ kaleng $= 39$ kaleng $\\implies$ <span class="text-red-600 font-bold">cukup bayar $36$ kaleng</span>!</li>' +
                  '<li>Biaya $= 36 \\times 25\\text{ ribu} =$ <span class="text-red-600 font-bold">$900$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 30 -> W3-PM-L5-06 (Non-Varian — PGK_TABEL Benar/Salah)
        {
          item_id: "W3-PM-L5-06",
          level: 5,
          topik: "Geometri & Pengukuran",
          subtopik: "Evaluasi Menyeluruh Limas Terpancung",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 105,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PM No. 17-19)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui rancangan kap lampu berbentuk limas persegi terpancung (Bagian II) yang dipotong dari limas persegi utuh $T.ABCD$, dengan panjang rusuk alas bawah $AB = 36\\text{ cm}$, panjang rusuk tegak limas kecil atas $TE = 10\\text{ cm}$, dan panjang rusuk miring kap lampu $EA = 20\\text{ cm}$.</p>" +
                "<p>Tentukan apakah setiap pernyataan berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                {
                  id: "R1",
                  html: "Panjang rusuk persegi pada tutup atas kap lampu ($EF$) adalah $12\\text{ cm}$."
                },
                {
                  id: "R2",
                  html: "Panjang minimal kawat yang diperlukan untuk membuat kerangka kap lampu adalah $136\\text{ cm}$."
                },
                {
                  id: "R3",
                  html: "Luas total permukaan kap lampu yang tidak tertutup kain (alas bawah dan tutup atas) adalah $1.440\\text{ cm}^2$."
                },
                {
                  id: "R4",
                  html: "Tinggi kap lampu (jarak tegak lurus antara tutup atas dan alas bawah) adalah $4\\sqrt{7}\\text{ cm}$."
                }
              ],
              ansB64: _e("1B-2S-3B-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> Rasio kesebangunan $= \\frac{10}{30} = \\frac{1}{3} \\implies EF = \\frac{1}{3} \\times 36 = 12\\text{ cm}$.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Salah</span>):</strong> Kerangka punya $4$ rusuk alas, $4$ rusuk atas, dan $4$ rusuk miring: <span class="text-red-600 font-bold">$4(36 + 12 + 20) = 272\\text{ cm}$</span>, bukan $136\\text{ cm}$!</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> Luas alas bawah $+$ atas $= 36^2 + 12^2 = 1.296 + 144 = 1.440\\text{ cm}^2$.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Tinggi limas utuh $= 6\\sqrt{7}\\text{ cm}$, tinggi limas kecil $= 2\\sqrt{7}\\text{ cm} \\implies$ tinggi kap lampu $= 6\\sqrt{7} - 2\\sqrt{7} = 4\\sqrt{7}\\text{ cm}$.</li>' +
                "</ol>"
              )
            }
          }
        }
      ]
    }
  };
})();
// END_OF_QUESTIONS_W3_PM_VERIFIED