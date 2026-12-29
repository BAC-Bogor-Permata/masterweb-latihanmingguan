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
     HELPER INLINE SVG GEOMETRI RESPONSIF (3 DIAGRAM: NO. 4, NO. 17, NO. 19)
  ========================================================================== */

  // No. 4: Trapesium koordinat PQRS dengan sisi sejajar vertikal PS & QR (dinamis Set A & Set B)
  function svgNo4(lblP, lblQ, lblR, lblS) {
    return (
      '<svg viewBox="0 0 280 215" class="mx-auto my-3 max-w-[260px] w-full h-auto" role="img" aria-label="Diagram trapesium PQRS pada bidang koordinat Kartesius">' +
        '<!-- Grid sumbu halus sebagai orientasi vertikal/horizontal -->' +
        '<line x1="22" y1="192" x2="258" y2="192" stroke="#cbd5e1" stroke-width="1.2" />' +
        '<line x1="36" y1="18" x2="36" y2="202" stroke="#cbd5e1" stroke-width="1.2" />' +
        '<!-- Trapesium PQRS: PS vertikal kiri, QR vertikal kanan -->' +
        '<polygon points="74,166 206,180 206,80 74,34" fill="#eff6ff" fill-opacity="0.7" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />' +
        '<!-- Titik sudut -->' +
        '<circle cx="74" cy="166" r="3.4" fill="#0f172a" />' +
        '<circle cx="206" cy="180" r="3.4" fill="#0f172a" />' +
        '<circle cx="206" cy="80" r="3.4" fill="#0f172a" />' +
        '<circle cx="74" cy="34" r="3.4" fill="#0f172a" />' +
        '<!-- Label koordinat -->' +
        '<text x="74" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">' + lblS + '</text>' +
        '<text x="214" y="76" text-anchor="start" font-size="13" font-weight="700" fill="#0f172a">' + lblR + '</text>' +
        '<text x="66" y="182" text-anchor="end" font-size="13" font-weight="700" fill="#0f172a">' + lblP + '</text>' +
        '<text x="214" y="186" text-anchor="start" font-size="13" font-weight="700" fill="#0f172a">' + lblQ + '</text>' +
      '</svg>'
    );
  }

  // No. 17: Lingkaran pusat O dengan sudut pusat AOB dan sudut keliling ACB
  var SVG_NO_17 =
    '<svg viewBox="0 0 250 230" class="mx-auto my-3 max-w-[240px] w-full h-auto" role="img" aria-label="Diagram lingkaran berpusat di O dengan titik A, B, dan C">' +
      '<circle cx="126" cy="108" r="86" fill="none" stroke="#1e293b" stroke-width="2.2" />' +
      '<!-- Jari-jari OA (bawah) dan OB (kanan bawah) -->' +
      '<line x1="126" y1="108" x2="126" y2="194" stroke="#1e293b" stroke-width="2.1" />' +
      '<line x1="126" y1="108" x2="200.5" y2="151" stroke="#1e293b" stroke-width="2.1" />' +
      '<!-- Tali busur CA dan CB -->' +
      '<line x1="43" y1="130" x2="126" y2="194" stroke="#1e293b" stroke-width="2.1" />' +
      '<line x1="43" y1="130" x2="200.5" y2="151" stroke="#1e293b" stroke-width="2.1" />' +
      '<circle cx="126" cy="108" r="3.6" fill="#0f172a" />' +
      '<text x="115" y="98" text-anchor="end" font-size="16" font-style="italic" font-weight="700" fill="#0f172a">O</text>' +
      '<text x="126" y="216" text-anchor="middle" font-size="16" font-style="italic" font-weight="700" fill="#0f172a">A</text>' +
      '<text x="214" y="164" text-anchor="start" font-size="16" font-style="italic" font-weight="700" fill="#0f172a">B</text>' +
      '<text x="26" y="136" text-anchor="end" font-size="16" font-style="italic" font-weight="700" fill="#0f172a">C</text>' +
    '</svg>';

  // No. 19: Kubus ABCD.EFGH dengan titik L di pertengahan rusuk EH
  var SVG_NO_19 =
    '<svg viewBox="0 0 250 235" class="mx-auto my-3 max-w-[240px] w-full h-auto" role="img" aria-label="Diagram kubus ABCD.EFGH dengan titik L di pertengahan rusuk EH">' +
      '<!-- Rusuk tersembunyi (putus-putus): AD, CD, DH -->' +
      '<line x1="46" y1="196" x2="90" y2="158" stroke="#475569" stroke-width="1.8" stroke-dasharray="5,4" />' +
      '<line x1="90" y1="158" x2="210" y2="158" stroke="#475569" stroke-width="1.8" stroke-dasharray="5,4" />' +
      '<line x1="90" y1="158" x2="90" y2="38" stroke="#475569" stroke-width="1.8" stroke-dasharray="5,4" />' +
      '<!-- Sisi depan ABFE -->' +
      '<rect x="46" y="76" width="120" height="120" fill="none" stroke="#1e293b" stroke-width="2.2" />' +
      '<!-- Rusuk tampak lainnya: EFGH & BCGF -->' +
      '<polyline points="46,76 90,38 210,38 166,76" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />' +
      '<polyline points="210,38 210,158 166,196" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />' +
      '<!-- Titik L tepat di pertengahan EH -->' +
      '<circle cx="68" cy="57" r="4.2" fill="#0f172a" />' +
      '<!-- Label titik sudut -->' +
      '<text x="34" y="212" text-anchor="end" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">A</text>' +
      '<text x="174" y="212" text-anchor="start" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">B</text>' +
      '<text x="218" y="164" text-anchor="start" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">C</text>' +
      '<text x="80" y="162" text-anchor="end" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">D</text>' +
      '<text x="34" y="81" text-anchor="end" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">E</text>' +
      '<text x="176" y="94" text-anchor="start" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">F</text>' +
      '<text x="218" y="32" text-anchor="start" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">G</text>' +
      '<text x="82" y="28" text-anchor="end" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">H</text>' +
      '<text x="58" y="48" text-anchor="end" font-size="15" font-style="italic" font-weight="700" fill="#0f172a">L</text>' +
    '</svg>';

  // Helper tabel perbandingan P vs Q Tailwind rapi (No. 20 & No. 22)
  function pqTable(pHtml, qHtml) {
    return (
      '<div class="overflow-x-auto my-3">' +
        '<table class="w-full max-w-sm mx-auto text-sm border border-slate-300 border-collapse rounded-lg overflow-hidden">' +
          '<thead>' +
            '<tr class="bg-slate-100 text-slate-800">' +
              '<th class="border border-slate-300 px-4 py-2 text-center font-bold w-1/2">$P$</th>' +
              '<th class="border border-slate-300 px-4 py-2 text-center font-bold w-1/2">$Q$</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody>' +
            '<tr class="bg-white">' +
              '<td class="border border-slate-300 px-4 py-2.5 text-center font-semibold">' + pHtml + '</td>' +
              '<td class="border border-slate-300 px-4 py-2.5 text-center font-semibold">' + qHtml + '</td>' +
            '</tr>' +
          '</tbody>' +
        '</table>' +
      '</div>'
    );
  }

  /* ==========================================================================
     BANK SOAL W4_PK — 30 BUTIR LENGKAP (6 SOAL x 5 LEVEL + 23 VARIAN SET B)
  ========================================================================== */
  window.LATIHAN_BANK["W4_PK"] = {
    week_id: "W4",
    subtes: "PK",
    subtes_name: "Pengetahuan Kuantitatif",
    levels: {
      /* ======================================================================
         LEVEL 1 — FONDASI SANGAT DASAR (No. 1 s.d. No. 6)
      ====================================================================== */
      1: [
        // No. 1 -> W4-PK-L1-01 (Bervarian A & B, shuffle: false)
        {
          item_id: "W4-PK-L1-01",
          level: 1,
          topik: "Bilangan",
          subtopik: "Urutan Hasil Operasi Bilangan",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 1)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui keempat nilai bilangan berikut:</p>" +
                '<p class="text-center py-1">$A = 2027 + \\dfrac{1}{7202}, \\quad B = 2027 - \\dfrac{1}{7202}, \\quad C = 2027 \\times \\dfrac{1}{7202}, \\quad D = 2027 \\div \\dfrac{1}{7202}.$</p>' +
                "<p>Hubungan keempat bilangan di atas yang benar adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$A > D > C > B$" },
                { id: "OPT_B", html: "$A > D > B > C$" },
                { id: "OPT_C", html: "$D > C > A > B$" },
                { id: "OPT_D", html: "$D > A > B > C$" },
                { id: "OPT_E", html: "$D > A > C > B$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Tidak perlu dihitung rinci, cukup taksir besarnya: <span class="text-red-600 font-bold">$D = 2027 \\times 7202$</span> (puluhan juta, paling besar!).</li>' +
                  '<li>$A$ sedikit di atas $2027$, sedangkan $B$ sedikit di bawah $2027 \\implies A &gt; B$. Sementara <span class="text-red-600 font-bold">$C = \\frac{2027}{7202} &lt; 1$</span> (paling kecil!).</li>' +
                  '<li>Jadi urutannya pasti <span class="text-red-600 font-bold">$D &gt; A &gt; B &gt; C$ (Opsi D)</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Diketahui keempat nilai bilangan berikut:</p>" +
                '<p class="text-center py-1">$A = 2026 + \\dfrac{1}{5000}, \\quad B = 2026 - \\dfrac{1}{5000}, \\quad C = 2026 \\times \\dfrac{1}{5000}, \\quad D = 2026 \\div \\dfrac{1}{5000}.$</p>' +
                "<p>Hubungan keempat bilangan di atas yang benar adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$A > D > C > B$" },
                { id: "OPT_B", html: "$A > D > B > C$" },
                { id: "OPT_C", html: "$D > C > A > B$" },
                { id: "OPT_D", html: "$D > A > B > C$" },
                { id: "OPT_E", html: "$D > A > C > B$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Tidak perlu dihitung rinci, cukup taksir besarnya: <span class="text-red-600 font-bold">$D = 2026 \\times 5000$</span> (lebih dari sepuluh juta, paling besar!).</li>' +
                  '<li>$A$ sedikit di atas $2026$, sedangkan $B$ sedikit di bawah $2026 \\implies A &gt; B$. Sementara <span class="text-red-600 font-bold">$C = \\frac{2026}{5000} &lt; 1$</span> (paling kecil!).</li>' +
                  '<li>Jadi urutannya pasti <span class="text-red-600 font-bold">$D &gt; A &gt; B &gt; C$ (Opsi D)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 2 -> W4-PK-L1-02 (Bervarian A & B)
        {
          item_id: "W4-PK-L1-02",
          level: 1,
          topik: "Bilangan",
          subtopik: "Aplikasi KPK Jadwal Lampu",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 16)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Tiga buah lampu hias di taman memiliki jadwal menyala yang berbeda. Lampu merah menyala setiap $15$ menit sekali, lampu kuning setiap $20$ menit sekali, dan lampu hijau setiap $30$ menit sekali. Jika ketiga lampu menyala bersamaan untuk pertama kalinya pada pukul $19.15$, pada pukul berapa ketiga lampu tersebut akan menyala bersama untuk <strong>ketiga kalinya</strong>?</p>",
              options: [
                { id: "OPT_A", html: "$19.45$" },
                { id: "OPT_B", html: "$20.15$" },
                { id: "OPT_C", html: "$20.30$" },
                { id: "OPT_D", html: "$21.00$" },
                { id: "OPT_E", html: "$21.15$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari interval menyala bersama dengan <span class="text-red-600 font-bold">$\\text{KPK}(15, 20, 30) = 60$ menit ($1$ jam)</span>.</li>' +
                  '<li>Hati-hati jebakan kata &ldquo;ketiga kalinya&rdquo;: Ke-1 $= 19.15 \\rightarrow$ Ke-2 $= 20.15 \\rightarrow$ <span class="text-red-600 font-bold">Ke-3 $= 21.15$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Tiga buah lampu hias di taman memiliki jadwal menyala yang berbeda. Lampu merah menyala setiap $12$ menit sekali, lampu kuning setiap $15$ menit sekali, dan lampu hijau setiap $20$ menit sekali. Jika ketiga lampu menyala bersamaan untuk pertama kalinya pada pukul $18.30$, pada pukul berapa ketiga lampu tersebut akan menyala bersama untuk <strong>ketiga kalinya</strong>?</p>",
              options: [
                { id: "OPT_A", html: "$19.00$" },
                { id: "OPT_B", html: "$19.30$" },
                { id: "OPT_C", html: "$20.00$" },
                { id: "OPT_D", html: "$20.15$" },
                { id: "OPT_E", html: "$20.30$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari interval menyala bersama dengan <span class="text-red-600 font-bold">$\\text{KPK}(12, 15, 20) = 60$ menit ($1$ jam)</span>.</li>' +
                  '<li>Hati-hati jebakan kata &ldquo;ketiga kalinya&rdquo;: Ke-1 $= 18.30 \\rightarrow$ Ke-2 $= 19.30 \\rightarrow$ <span class="text-red-600 font-bold">Ke-3 $= 20.30$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 3 -> W4-PK-L1-03 (Bervarian A & B)
        {
          item_id: "W4-PK-L1-03",
          level: 1,
          topik: "Aljabar & Fungsi",
          subtopik: "Sifat Suku Tengah Barisan Aritmetika",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 8)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jika $30,\\; 23,\\; x,\\; 9,\\; \\dots$ adalah suatu barisan aritmetika, maka nilai $2 \\times U_6$ senilai dengan $U_5 + \\dots$</p>",
              options: [
                { id: "OPT_A", html: "$U_1$" },
                { id: "OPT_B", html: "$U_2$" },
                { id: "OPT_C", html: "$U_6$" },
                { id: "OPT_D", html: "$U_7$" },
                { id: "OPT_E", html: "$U_8$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat sifat cepat suku tengah barisan aritmetika: <span class="text-red-600 font-bold">$2U_n = U_{n-1} + U_{n+1}$</span> (jumlah nomor indeks kiri dan kanan selalu sama: $6 + 6 = 5 + 7$).</li>' +
                  '<li>Jadi $2U_6 = U_5 +$ <span class="text-red-600 font-bold">$U_7$</span>, tanpa perlu menghitung nilai sukunya satu per satu!</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jika $40,\\; 34,\\; x,\\; 22,\\; \\dots$ adalah suatu barisan aritmetika, maka nilai $2 \\times U_8$ senilai dengan $U_7 + \\dots$</p>",
              options: [
                { id: "OPT_A", html: "$U_1$" },
                { id: "OPT_B", html: "$U_6$" },
                { id: "OPT_C", html: "$U_8$" },
                { id: "OPT_D", html: "$U_9$" },
                { id: "OPT_E", html: "$U_{10}$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat sifat cepat suku tengah barisan aritmetika: <span class="text-red-600 font-bold">$2U_n = U_{n-1} + U_{n+1}$</span> (jumlah nomor indeks kiri dan kanan selalu sama: $8 + 8 = 7 + 9$).</li>' +
                  '<li>Jadi $2U_8 = U_7 +$ <span class="text-red-600 font-bold">$U_9$</span>, tanpa perlu menghitung nilai sukunya satu per satu!</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 4 -> W4-PK-L1-04 (Bervarian A & B + INLINE SVG koordinat dinamis Set A & Set B)
        {
          item_id: "W4-PK-L1-04",
          level: 1,
          topik: "Geometri & Pengukuran",
          subtopik: "Jarak Dua Garis Sejajar Koordinat",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 5)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Suatu prisma dengan tinggi $3$ memiliki alas berupa daerah trapesium $PQRS$ pada bidang koordinat Kartesius seperti gambar berikut, dengan koordinat $P(3, 2)$, $Q(8, 1)$, $R(8, 7)$, dan $S(3, 10)$.</p>" +
                svgNo4("P(3, 2)", "Q(8, 1)", "R(8, 7)", "S(3, 10)") +
                "<p>Jarak antara sisi sejajar $PS$ dan sisi $QR$ sama dengan ...</p>",
              options: [
                { id: "OPT_A", html: "$4$" },
                { id: "OPT_B", html: "$\\sqrt{17}$" },
                { id: "OPT_C", html: "$5$" },
                { id: "OPT_D", html: "$4\\sqrt{2}$" },
                { id: "OPT_E", html: "$8$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Perhatikan absis ($x$) titik sudutnya: sisi $PS$ tegak lurus vertikal pada garis $x = 3$, sedangkan sisi $QR$ vertikal pada garis $x = 8$.</li>" +
                  '<li>Jarak tegak lurus antara dua garis vertikal cukup selisih nilai $x$-nya: <span class="text-red-600 font-bold">$8 - 3 = 5$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Suatu prisma dengan tinggi $3$ memiliki alas berupa daerah trapesium $PQRS$ pada bidang koordinat Kartesius seperti gambar berikut, dengan koordinat $P(2, 1)$, $Q(9, 0)$, $R(9, 6)$, dan $S(2, 9)$.</p>" +
                svgNo4("P(2, 1)", "Q(9, 0)", "R(9, 6)", "S(2, 9)") +
                "<p>Jarak antara sisi sejajar $PS$ dan sisi $QR$ sama dengan ...</p>",
              options: [
                { id: "OPT_A", html: "$5$" },
                { id: "OPT_B", html: "$6$" },
                { id: "OPT_C", html: "$7$" },
                { id: "OPT_D", html: "$8$" },
                { id: "OPT_E", html: "$9$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Perhatikan absis ($x$) titik sudutnya: sisi $PS$ tegak lurus vertikal pada garis $x = 2$, sedangkan sisi $QR$ vertikal pada garis $x = 9$.</li>" +
                  '<li>Jarak tegak lurus antara dua garis vertikal cukup selisih nilai $x$-nya: <span class="text-red-600 font-bold">$9 - 2 = 7$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 5 -> W4-PK-L1-05 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W4-PK-L1-05",
          level: 1,
          topik: "Analisis Data & Peluang",
          subtopik: "Rata-Rata Data Tunggal",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 50,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-5 Prosus Inten (PK No. 9)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sekumpulan enam data bilangan $5,\\; 7,\\; 8,\\; 8,\\; 10,\\; x$ memiliki rata-rata tepat $8$. Nilai $x$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("10"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Total jumlah $6$ data $= 6 \\times 8 =$ <span class="text-red-600 font-bold">$48$</span>.</li>' +
                  "<li>Jumlah $5$ data yang diketahui $= 5 + 7 + 8 + 8 + 10 = 38$.</li>" +
                  '<li>Maka $x = 48 - 38 =$ <span class="text-red-600 font-bold">$10$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sekumpulan enam data bilangan $4,\\; 6,\\; 7,\\; 9,\\; 10,\\; x$ memiliki rata-rata tepat $8$. Nilai $x$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("12"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Total jumlah $6$ data $= 6 \\times 8 =$ <span class="text-red-600 font-bold">$48$</span>.</li>' +
                  "<li>Jumlah $5$ data yang diketahui $= 4 + 6 + 7 + 9 + 10 = 36$.</li>" +
                  '<li>Maka $x = 48 - 36 =$ <span class="text-red-600 font-bold">$12$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 6 -> W4-PK-L1-06 (Bervarian A & B)
        {
          item_id: "W4-PK-L1-06",
          level: 1,
          topik: "Analisis Data & Peluang",
          subtopik: "Peluang Bilangan Prima",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-5 Prosus Inten (PK No. 17)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Dari himpunan bilangan bulat $1$ sampai $15$, diambil satu bilangan secara acak. Peluang terambilnya bilangan prima adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\dfrac{1}{3}$" },
                { id: "OPT_B", html: "$\\dfrac{2}{5}$" },
                { id: "OPT_C", html: "$\\dfrac{7}{15}$" },
                { id: "OPT_D", html: "$\\dfrac{8}{15}$" },
                { id: "OPT_E", html: "$\\dfrac{3}{5}$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Daftar bilangan prima dari $1$ s.d. $15$ (ingat: <span class="text-red-600 font-bold">$1$ BUKAN bilangan prima!</span>): $\\{2, 3, 5, 7, 11, 13\\} \\rightarrow$ ada $6$ bilangan.</li>' +
                  '<li>Peluang $= \\frac{6}{15} =$ <span class="text-red-600 font-bold">$\\frac{2}{5}$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Dari himpunan bilangan bulat $1$ sampai $20$, diambil satu bilangan secara acak. Peluang terambilnya bilangan prima adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\dfrac{7}{20}$" },
                { id: "OPT_B", html: "$\\dfrac{2}{5}$" },
                { id: "OPT_C", html: "$\\dfrac{9}{20}$" },
                { id: "OPT_D", html: "$\\dfrac{1}{2}$" },
                { id: "OPT_E", html: "$\\dfrac{11}{20}$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Daftar bilangan prima dari $1$ s.d. $20$ (ingat: <span class="text-red-600 font-bold">$1$ BUKAN bilangan prima!</span>): $\\{2, 3, 5, 7, 11, 13, 17, 19\\} \\rightarrow$ ada $8$ bilangan.</li>' +
                  '<li>Peluang $= \\frac{8}{20} =$ <span class="text-red-600 font-bold">$\\frac{2}{5}$</span>.</li>' +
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
        // No. 7 -> W4-PK-L2-01 (Bervarian A & B)
        {
          item_id: "W4-PK-L2-01",
          level: 2,
          topik: "Geometri & Pengukuran",
          subtopik: "Luas Trapesium Koordinat",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 6)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Suatu prisma memiliki alas berupa trapesium $PQRS$ dengan titik sudut $P(3, 2)$, $Q(8, 1)$, $R(8, 7)$, dan $S(3, 10)$. Luas daerah trapesium $PQRS$ sama dengan ...</p>",
              options: [
                { id: "OPT_A", html: "$13$" },
                { id: "OPT_B", html: "$26$" },
                { id: "OPT_C", html: "$35$" },
                { id: "OPT_D", html: "$52$" },
                { id: "OPT_E", html: "$70$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung panjang dua sisi sejajar vertikalnya: $PS = 10 - 2 = 8$ dan $QR = 7 - 1 = 6$.</li>" +
                  "<li>Tinggi trapesium (jarak antarsisi sejajar) $= 8 - 3 = 5$.</li>" +
                  '<li>$\\text{Luas} = \\frac{1}{2}(8 + 6) \\times 5 = 7 \\times 5 =$ <span class="text-red-600 font-bold">$35$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Suatu prisma memiliki alas berupa trapesium $PQRS$ dengan titik sudut $P(2, 1)$, $Q(6, 2)$, $R(6, 8)$, dan $S(2, 11)$. Luas daerah trapesium $PQRS$ sama dengan ...</p>",
              options: [
                { id: "OPT_A", html: "$16$" },
                { id: "OPT_B", html: "$24$" },
                { id: "OPT_C", html: "$32$" },
                { id: "OPT_D", html: "$48$" },
                { id: "OPT_E", html: "$64$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung panjang dua sisi sejajar vertikalnya: $PS = 11 - 1 = 10$ dan $QR = 8 - 2 = 6$.</li>" +
                  "<li>Tinggi trapesium (jarak antarsisi sejajar) $= 6 - 2 = 4$.</li>" +
                  '<li>$\\text{Luas} = \\frac{1}{2}(10 + 6) \\times 4 = 8 \\times 4 =$ <span class="text-red-600 font-bold">$32$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 8 -> W4-PK-L2-02 (Bervarian A & B)
        {
          item_id: "W4-PK-L2-02",
          level: 2,
          topik: "Geometri & Pengukuran",
          subtopik: "Volume Prisma Alas Trapesium",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 7)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Suatu prisma tegak dengan tinggi $3$ memiliki alas berupa trapesium $PQRS$ dengan titik sudut $P(3, 2)$, $Q(8, 1)$, $R(8, 7)$, dan $S(3, 10)$. Volume prisma tersebut sama dengan ...</p>",
              options: [
                { id: "OPT_A", html: "$26$" },
                { id: "OPT_B", html: "$39$" },
                { id: "OPT_C", html: "$78$" },
                { id: "OPT_D", html: "$105$" },
                { id: "OPT_E", html: "$175$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cari luas alas trapesium: $L_{\\text{alas}} = \\frac{1}{2}((10 - 2) + (7 - 1)) \\times (8 - 3) = \\frac{1}{2}(14)(5) = 35$.</li>" +
                  '<li>Rumus volume prisma: <span class="text-red-600 font-bold">$V = L_{\\text{alas}} \\times t_{\\text{prisma}} = 35 \\times 3 = 105$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Suatu prisma tegak dengan tinggi $4$ memiliki alas berupa trapesium $PQRS$ dengan titik sudut $P(2, 1)$, $Q(6, 2)$, $R(6, 8)$, dan $S(2, 11)$. Volume prisma tersebut sama dengan ...</p>",
              options: [
                { id: "OPT_A", html: "$64$" },
                { id: "OPT_B", html: "$96$" },
                { id: "OPT_C", html: "$112$" },
                { id: "OPT_D", html: "$128$" },
                { id: "OPT_E", html: "$160$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cari luas alas trapesium: $L_{\\text{alas}} = \\frac{1}{2}((11 - 1) + (8 - 2)) \\times (6 - 2) = \\frac{1}{2}(16)(4) = 32$.</li>" +
                  '<li>Rumus volume prisma: <span class="text-red-600 font-bold">$V = L_{\\text{alas}} \\times t_{\\text{prisma}} = 32 \\times 4 = 128$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 9 -> W4-PK-L2-03 (Bervarian A & B)
        {
          item_id: "W4-PK-L2-03",
          level: 2,
          topik: "Analisis Data & Peluang",
          subtopik: "Peluang Bilangan Komposit",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 17)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Terdapat himpunan bilangan bulat dari $10$ sampai $30$ (inklusif). Jika diambil sebuah bilangan secara acak, peluang terambilnya bilangan komposit adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\dfrac{10}{20}$" },
                { id: "OPT_B", html: "$\\dfrac{11}{20}$" },
                { id: "OPT_C", html: "$\\dfrac{15}{21}$" },
                { id: "OPT_D", html: "$\\dfrac{12}{21}$" },
                { id: "OPT_E", html: "$\\dfrac{13}{21}$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hati-hati menghitung banyak bilangan dari $10$ s.d. $30$: <span class="text-red-600 font-bold">$n(S) = 30 - 10 + 1 = 21$</span> (bukan $20$!).</li>' +
                  "<li>Lebih cepat hitung komplemennya (bilangan prima): $\\{11, 13, 17, 19, 23, 29\\} \\implies$ ada $6$ prima.</li>" +
                  '<li>Banyak bilangan komposit $= 21 - 6 = 15 \\implies$ Peluang $= $ <span class="text-red-600 font-bold">$\\frac{15}{21}$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Terdapat himpunan bilangan bulat dari $10$ sampai $25$ (inklusif). Jika diambil sebuah bilangan secara acak, peluang terambilnya bilangan komposit adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\dfrac{10}{16}$" },
                { id: "OPT_B", html: "$\\dfrac{11}{16}$" },
                { id: "OPT_C", html: "$\\dfrac{11}{15}$" },
                { id: "OPT_D", html: "$\\dfrac{9}{16}$" },
                { id: "OPT_E", html: "$\\dfrac{12}{16}$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hati-hati menghitung banyak bilangan dari $10$ s.d. $25$: <span class="text-red-600 font-bold">$n(S) = 25 - 10 + 1 = 16$</span> (bukan $15$!).</li>' +
                  "<li>Lebih cepat hitung komplemennya (bilangan prima): $\\{11, 13, 17, 19, 23\\} \\implies$ ada $5$ prima.</li>" +
                  '<li>Banyak bilangan komposit $= 16 - 5 = 11 \\implies$ Peluang $= $ <span class="text-red-600 font-bold">$\\frac{11}{16}$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 10 -> W4-PK-L2-04 (Bervarian A & B, shuffle: false)
        {
          item_id: "W4-PK-L2-04",
          level: 2,
          topik: "Analisis Data & Peluang",
          subtopik: "Evaluasi Ukuran Pemusatan & Sebaran",
          format: "PG_5",
          t_min: 8,
          t_soft: 70,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 9)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Data $4,\\; 6,\\; 7,\\; 7,\\; 9,\\; 11,\\; x$ memiliki rata-rata $8$. Perhatikan keempat pernyataan berikut:</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) Nilai $x$ adalah $12$.</li>" +
                  "<li>(2) Median data tersebut adalah $7$.</li>" +
                  "<li>(3) Modus data tersebut hanya satu, yaitu $7$.</li>" +
                  "<li>(4) Jangkauan data tersebut adalah $8$.</li>" +
                "</ol>" +
                "<p>Banyak pernyataan yang bernilai benar adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$0$" },
                { id: "OPT_B", html: "$1$" },
                { id: "OPT_C", html: "$2$" },
                { id: "OPT_D", html: "$3$" },
                { id: "OPT_E", html: "$4$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari $x$: jumlah $7$ data $= 7 \\times 8 = 56 \\implies x = 56 - (4 + 6 + 7 + 7 + 9 + 11) = 56 - 44 = 12 \\rightarrow$ <span class="text-red-600 font-bold">(1) Benar</span>.</li>' +
                  '<li>Urutkan data: $4, 6, 7, 7, 9, 11, 12$. Data tengah ke-4 $= 7 \\rightarrow$ <span class="text-red-600 font-bold">(2) Benar</span>.</li>' +
                  '<li>Nilai yang muncul paling banyak hanya $7$ ($2\\times$) $\\rightarrow$ <span class="text-red-600 font-bold">(3) Benar</span>.</li>' +
                  '<li>Jangkauan $= 12 - 4 = 8 \\rightarrow$ <span class="text-red-600 font-bold">(4) Benar</span>. Jadi ada <span class="text-red-600 font-bold">$4$ pernyataan benar (Opsi E)</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Data $3,\\; 5,\\; 6,\\; 6,\\; 8,\\; 10,\\; x$ memiliki rata-rata $7$. Perhatikan keempat pernyataan berikut:</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) Nilai $x$ adalah $11$.</li>" +
                  "<li>(2) Median data tersebut adalah $6$.</li>" +
                  "<li>(3) Modus data tersebut hanya satu, yaitu $6$.</li>" +
                  "<li>(4) Jangkauan data tersebut adalah $9$.</li>" +
                "</ol>" +
                "<p>Banyak pernyataan yang bernilai benar adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$0$" },
                { id: "OPT_B", html: "$1$" },
                { id: "OPT_C", html: "$2$" },
                { id: "OPT_D", html: "$3$" },
                { id: "OPT_E", html: "$4$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari $x$: jumlah $7$ data $= 7 \\times 7 = 49 \\implies x = 49 - (3 + 5 + 6 + 6 + 8 + 10) = 49 - 38 = 11 \\rightarrow$ <span class="text-red-600 font-bold">(1) Benar</span>.</li>' +
                  '<li>Urutkan data: $3, 5, 6, 6, 8, 10, 11$. Data tengah ke-4 $= 6 \\rightarrow$ <span class="text-red-600 font-bold">(2) Benar</span>.</li>' +
                  '<li>Nilai yang muncul paling banyak hanya $6$ ($2\\times$) $\\rightarrow$ <span class="text-red-600 font-bold">(3) Benar</span>.</li>' +
                  '<li>Jangkauan $= 11 - 3 = 8 \\ne 9 \\rightarrow$ <span class="text-red-600 font-bold">(4) Salah</span>. Jadi ada <span class="text-red-600 font-bold">$3$ pernyataan benar (Opsi D)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 11 -> W4-PK-L2-05 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W4-PK-L2-05",
          level: 2,
          topik: "Bilangan",
          subtopik: "Penyederhanaan Bentuk Eksponen",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 60,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-5 Prosus Inten (PK No. 2)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jika $2^{10} \\times 3^{15} = a^b$, dengan $a$ dan $b$ adalah bilangan bulat positif serta $b > 1$, maka nilai dari $a + b$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("113"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari faktor persekutuan terbesar pangkatnya: <span class="text-red-600 font-bold">$\\text{FPB}(10, 15) = 5$</span> (bilangan prima, sehingga $b = 5$ tunggal!).</li>' +
                  "<li>Keluarkan pangkat $5$: $2^{10} \\times 3^{15} = (2^2 \\times 3^3)^5 = (4 \\times 27)^5 = 108^5$.</li>" +
                  '<li>Maka $a + b = 108 + 5 =$ <span class="text-red-600 font-bold">$113$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jika $2^{14} \\times 3^{21} = a^b$, dengan $a$ dan $b$ adalah bilangan bulat positif serta $b > 1$, maka nilai dari $a + b$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("115"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari faktor persekutuan terbesar pangkatnya: <span class="text-red-600 font-bold">$\\text{FPB}(14, 21) = 7$</span> (bilangan prima, sehingga $b = 7$ tunggal!).</li>' +
                  "<li>Keluarkan pangkat $7$: $2^{14} \\times 3^{21} = (2^2 \\times 3^3)^7 = (4 \\times 27)^7 = 108^7$.</li>" +
                  '<li>Maka $a + b = 108 + 7 =$ <span class="text-red-600 font-bold">$115$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 12 -> W4-PK-L2-06 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W4-PK-L2-06",
          level: 2,
          topik: "Aljabar & Fungsi",
          subtopik: "Evaluasi Fungsi Invers Linear",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 50,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-5 Prosus Inten (PK No. 15)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui fungsi linear $f(x) = 2x + 3$. Nilai dari $f^{-1}(11)$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("4"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai sifat dasar invers tanpa perlu mencari rumus $f^{-1}(x)$: <span class="text-red-600 font-bold">$f^{-1}(11) = k \\iff f(k) = 11$</span>.</li>' +
                  '<li>Substitusi: $2k + 3 = 11 \\implies 2k = 8 \\implies k =$ <span class="text-red-600 font-bold">$4$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Diketahui fungsi linear $f(x) = 3x - 2$. Nilai dari $f^{-1}(13)$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("5"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai sifat dasar invers tanpa perlu mencari rumus $f^{-1}(x)$: <span class="text-red-600 font-bold">$f^{-1}(13) = k \\iff f(k) = 13$</span>.</li>' +
                  '<li>Substitusi: $3k - 2 = 13 \\implies 3k = 15 \\implies k =$ <span class="text-red-600 font-bold">$5$</span>.</li>' +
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
        // No. 13 -> W4-PK-L3-01 (Bervarian A & B)
        {
          item_id: "W4-PK-L3-01",
          level: 3,
          topik: "Bilangan",
          subtopik: "Persamaan Eksponen Bilangan Bulat",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 2)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jika $2^{22} \\times 3^{33} = a^b$, dengan $a$ dan $b$ adalah bilangan bulat positif serta $b > 1$, maka nilai $a + b$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$108$" },
                { id: "OPT_B", html: "$109$" },
                { id: "OPT_C", html: "$118$" },
                { id: "OPT_D", html: "$119$" },
                { id: "OPT_E", html: "$128$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari <span class="text-red-600 font-bold">$\\text{FPB}(22, 33) = 11$</span> (bilangan prima, sehingga $b = 11$ satu-satunya pilihan untuk $b &gt; 1$).</li>' +
                  "<li>Kelompokkan: $2^{22} \\times 3^{33} = (2^2 \\times 3^3)^{11} = (4 \\times 27)^{11} = 108^{11}$.</li>" +
                  '<li>Maka $a + b = 108 + 11 =$ <span class="text-red-600 font-bold">$119$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jika $2^{26} \\times 3^{39} = a^b$, dengan $a$ dan $b$ adalah bilangan bulat positif serta $b > 1$, maka nilai $a + b$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$108$" },
                { id: "OPT_B", html: "$111$" },
                { id: "OPT_C", html: "$119$" },
                { id: "OPT_D", html: "$121$" },
                { id: "OPT_E", html: "$131$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari <span class="text-red-600 font-bold">$\\text{FPB}(26, 39) = 13$</span> (bilangan prima, sehingga $b = 13$ satu-satunya pilihan untuk $b &gt; 1$).</li>' +
                  "<li>Kelompokkan: $2^{26} \\times 3^{39} = (2^2 \\times 3^3)^{13} = (4 \\times 27)^{13} = 108^{13}$.</li>" +
                  '<li>Maka $a + b = 108 + 13 =$ <span class="text-red-600 font-bold">$121$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 14 -> W4-PK-L3-02 (Non-Varian, shuffle: false)
        {
          item_id: "W4-PK-L3-02",
          level: 3,
          topik: "Bilangan",
          subtopik: "Keterbagian Pangkat oleh 10",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Di antara keempat bilangan berikut:</p>" +
                '<p class="text-center font-semibold py-1">$2^{100} + 2^{102}, \\quad 3^{100} + 3^{102}, \\quad 5^{100} + 5^{101}, \\quad 9^{100} + 9^{101},$</p>' +
                "<p>banyak bilangan yang habis dibagi $10$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$0$" },
                { id: "OPT_B", html: "$1$" },
                { id: "OPT_C", html: "$2$" },
                { id: "OPT_D", html: "$3$" },
                { id: "OPT_E", html: "$4$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Trik cepat: <span class="text-red-600 font-bold">keluarkan pangkat terkecilnya lalu cek apakah ada faktor $10$ (atau $2 \\times 5$)</span>.</li>' +
                  "<li>$2^{100}(1 + 2^2) = 5 \\cdot 2^{100} = 10 \\cdot 2^{99}$ (habis dibagi $10$); $3^{100}(1 + 3^2) = 10 \\cdot 3^{100}$ (habis dibagi $10$).</li>" +
                  "<li>$5^{100}(1 + 5) = 6 \\cdot 5^{100} = 30 \\cdot 5^{99}$ (habis dibagi $10$); $9^{100}(1 + 9) = 10 \\cdot 9^{100}$ (habis dibagi $10$).</li>" +
                  '<li>Seluruh <span class="text-red-600 font-bold">$4$ bilangan</span> habis dibagi $10$ (<span class="text-red-600 font-bold">Opsi E</span>).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 15 -> W4-PK-L3-03 (Bervarian A & B)
        {
          item_id: "W4-PK-L3-03",
          level: 3,
          topik: "Bilangan",
          subtopik: "Membandingkan Pecahan Berpenyebut Besar",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 4)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Bilangan berikut yang nilainya <strong>paling besar</strong> adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\dfrac{1}{2027 \\times 2011}$" },
                { id: "OPT_B", html: "$\\dfrac{1}{2026 \\times 2012}$" },
                { id: "OPT_C", html: "$\\dfrac{1}{2025 \\times 2013}$" },
                { id: "OPT_D", html: "$\\dfrac{1}{2024 \\times 2014}$" },
                { id: "OPT_E", html: "$\\dfrac{1}{2023 \\times 2015}$" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Karena semua pembilangnya $1$, <span class="text-red-600 font-bold">pecahan TERBESAR terjadi saat penyebutnya TERKECIL</span>.</li>' +
                  "<li>Perhatikan jumlah pasangan faktor di penyebut selalu sama ($2027 + 2011 = 4038$, titik tengah $m = 2019$).</li>" +
                  '<li>Pakai identitas <span class="text-red-600 font-bold">$(m + d)(m - d) = m^2 - d^2$</span>: makin besar jarak $d$, hasil kalinya makin KECIL! Jarak terbesar adalah $d = 8$ pada $2027 \\times 2011 = 2019^2 - 64$. Jadi yang terbesar adalah <span class="text-red-600 font-bold">$\\frac{1}{2027 \\times 2011}$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Bilangan berikut yang nilainya <strong>paling besar</strong> adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$\\dfrac{1}{2028 \\times 2012}$" },
                { id: "OPT_B", html: "$\\dfrac{1}{2027 \\times 2013}$" },
                { id: "OPT_C", html: "$\\dfrac{1}{2026 \\times 2014}$" },
                { id: "OPT_D", html: "$\\dfrac{1}{2025 \\times 2015}$" },
                { id: "OPT_E", html: "$\\dfrac{1}{2024 \\times 2016}$" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Karena semua pembilangnya $1$, <span class="text-red-600 font-bold">pecahan TERBESAR terjadi saat penyebutnya TERKECIL</span>.</li>' +
                  "<li>Perhatikan jumlah pasangan faktor di penyebut selalu sama ($2028 + 2012 = 4040$, titik tengah $m = 2020$).</li>" +
                  '<li>Pakai identitas <span class="text-red-600 font-bold">$(m + d)(m - d) = m^2 - d^2$</span>: makin besar jarak $d$, hasil kalinya makin KECIL! Jarak terbesar adalah $d = 8$ pada $2028 \\times 2012 = 2020^2 - 64$. Jadi yang terbesar adalah <span class="text-red-600 font-bold">$\\frac{1}{2028 \\times 2012}$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 16 -> W4-PK-L3-04 (Bervarian A & B, shuffle: false)
        {
          item_id: "W4-PK-L3-04",
          level: 3,
          topik: "Geometri & Pengukuran",
          subtopik: "Perbandingan Trigonometri Sudut Lancip",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 10)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jika $0^\\circ < \\alpha < 90^\\circ$ dan $\\cos\\alpha = \\dfrac{3}{7}$, perhatikan empat pernyataan berikut:</p>" +
                '<ol class="list-none pl-2 space-y-1.5 my-2">' +
                  "<li>(1) $\\dfrac{1}{\\sin\\alpha} = \\dfrac{7}{\\sqrt{40}}$</li>" +
                  "<li>(2) $\\tan\\alpha = \\dfrac{\\sqrt{40}}{3}$</li>" +
                  "<li>(3) $\\cos\\alpha < \\sin\\alpha$</li>" +
                  "<li>(4) $\\cos(90^\\circ - \\alpha) = \\dfrac{7}{\\sqrt{40}}$</li>" +
                "</ol>" +
                "<p>Pernyataan yang bernilai benar adalah ...</p>",
              options: [
                { id: "OPT_A", html: "(1), (2), dan (3) saja" },
                { id: "OPT_B", html: "(1) dan (3) saja" },
                { id: "OPT_C", html: "(2) dan (4) saja" },
                { id: "OPT_D", html: "(4) saja" },
                { id: "OPT_E", html: "Semua pilihan benar" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Gambar segitiga siku-siku: samping $= 3$, miring $= 7 \\implies$ <span class="text-red-600 font-bold">depan $= \\sqrt{7^2 - 3^2} = \\sqrt{40}$</span>.</li>' +
                  '<li>Jadi $\\sin\\alpha = \\frac{\\sqrt{40}}{7} \\implies$ <span class="text-red-600 font-bold">(1) Benar</span> ($\\frac{1}{\\sin\\alpha} = \\frac{7}{\\sqrt{40}}$) dan <span class="text-red-600 font-bold">(2) Benar</span> ($\\tan\\alpha = \\frac{\\sqrt{40}}{3}$).</li>' +
                  '<li><strong>(3) <span class="text-red-600 font-bold">Benar</span>:</strong> Karena $\\sqrt{40} &gt; 6 &gt; 3$, maka $\\frac{3}{7} &lt; \\frac{\\sqrt{40}}{7}$ ($\\cos\\alpha &lt; \\sin\\alpha$).</li>' +
                  '<li><strong>(4) Salah:</strong> $\\cos(90^\\circ - \\alpha) = \\sin\\alpha = \\frac{\\sqrt{40}}{7}$ (terbalik!). Jawaban: <span class="text-red-600 font-bold">Opsi A</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jika $0^\\circ < \\alpha < 90^\\circ$ dan $\\cos\\alpha = \\dfrac{5}{9}$, perhatikan empat pernyataan berikut:</p>" +
                '<ol class="list-none pl-2 space-y-1.5 my-2">' +
                  "<li>(1) $\\dfrac{1}{\\sin\\alpha} = \\dfrac{9}{\\sqrt{56}}$</li>" +
                  "<li>(2) $\\tan\\alpha = \\dfrac{\\sqrt{56}}{5}$</li>" +
                  "<li>(3) $\\cos\\alpha < \\sin\\alpha$</li>" +
                  "<li>(4) $\\cos(90^\\circ - \\alpha) = \\dfrac{9}{\\sqrt{56}}$</li>" +
                "</ol>" +
                "<p>Pernyataan yang bernilai benar adalah ...</p>",
              options: [
                { id: "OPT_A", html: "(1), (2), dan (3) saja" },
                { id: "OPT_B", html: "(1) dan (3) saja" },
                { id: "OPT_C", html: "(2) dan (4) saja" },
                { id: "OPT_D", html: "(4) saja" },
                { id: "OPT_E", html: "Semua pilihan benar" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Gambar segitiga siku-siku: samping $= 5$, miring $= 9 \\implies$ <span class="text-red-600 font-bold">depan $= \\sqrt{9^2 - 5^2} = \\sqrt{56}$</span>.</li>' +
                  '<li>Jadi $\\sin\\alpha = \\frac{\\sqrt{56}}{9} \\implies$ <span class="text-red-600 font-bold">(1) Benar</span> ($\\frac{1}{\\sin\\alpha} = \\frac{9}{\\sqrt{56}}$) dan <span class="text-red-600 font-bold">(2) Benar</span> ($\\tan\\alpha = \\frac{\\sqrt{56}}{5}$).</li>' +
                  '<li><strong>(3) <span class="text-red-600 font-bold">Benar</span>:</strong> Karena $\\sqrt{56} &gt; 7 &gt; 5$, maka $\\frac{5}{9} &lt; \\frac{\\sqrt{56}}{9}$ ($\\cos\\alpha &lt; \\sin\\alpha$).</li>' +
                  '<li><strong>(4) Salah:</strong> $\\cos(90^\\circ - \\alpha) = \\sin\\alpha = \\frac{\\sqrt{56}}{9}$ (terbalik!). Jawaban: <span class="text-red-600 font-bold">Opsi A</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 17 -> W4-PK-L3-05 (Non-Varian + INLINE SVG, shuffle: false)
        {
          item_id: "W4-PK-L3-05",
          level: 3,
          topik: "Geometri & Pengukuran",
          subtopik: "Busur, Juring, & Sudut Lingkaran",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan gambar lingkaran dengan pusat di titik $O$ berikut! Diketahui panjang busur minor $AB = 5\\text{ cm}$ dengan keliling lingkaran penuh adalah $30\\text{ cm}$.</p>" +
                SVG_NO_17 +
                "<p>Manakah dari keempat pernyataan berikut yang bernilai benar?</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) Panjang jari-jari lingkaran adalah $10\\text{ cm}$.</li>" +
                  "<li>(2) Luas juring kecil $AOB$ adalah $37\\pi\\text{ cm}^2$.</li>" +
                  "<li>(3) Besar $\\angle AOB = 50^\\circ$.</li>" +
                  "<li>(4) Besar $\\angle ACB = 30^\\circ$.</li>" +
                "</ol>",
              options: [
                { id: "OPT_A", html: "(1), (2), dan (3) saja" },
                { id: "OPT_B", html: "(1) dan (3) saja" },
                { id: "OPT_C", html: "(2) dan (4) saja" },
                { id: "OPT_D", html: "(4) saja" },
                { id: "OPT_E", html: "Semua pilihan benar" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari rasio sudut pusat langsung dari busur: <span class="text-red-600 font-bold">$\\frac{\\angle AOB}{360^\\circ} = \\frac{5}{30} = \\frac{1}{6} \\implies \\angle AOB = 60^\\circ$</span> $\\rightarrow$ (3) Salah.</li>' +
                  '<li><strong>(4) <span class="text-red-600 font-bold">Benar</span>:</strong> Sudut keliling $= \\frac{1}{2} \\times$ sudut pusat $\\implies \\angle ACB = \\frac{1}{2}(60^\\circ) = 30^\\circ$.</li>' +
                  '<li><strong>(1) &amp; (2) Salah:</strong> $2\\pi r = 30 \\implies r = \\frac{15}{\\pi} \\ne 10$, dan luas juring $= \\frac{1}{6}\\pi r^2 = \\frac{37{,}5}{\\pi} \\ne 37\\pi$. Jawaban: <span class="text-red-600 font-bold">(4) saja (Opsi D)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 18 -> W4-PK-L3-06 (Bervarian A & B)
        {
          item_id: "W4-PK-L3-06",
          level: 3,
          topik: "Aljabar & Fungsi",
          subtopik: "Hubungan Gradien Garis Tegak Lurus & Sejajar",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 18)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui garis $y + ax - 2 = 0$ dan garis $y = cx - 3$ berpotongan saling tegak lurus di suatu titik pada sumbu-$x$ negatif. Selain itu, garis $y = bx + d$ memotong sumbu-$y$ positif di titik $(0, 1)$ dan sejajar terhadap sumbu-$x$. Nilai dari $b + a \\times c - d$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$-2$" },
                { id: "OPT_B", html: "$-1$" },
                { id: "OPT_C", html: "$0$" },
                { id: "OPT_D", html: "$1$" },
                { id: "OPT_E", html: "$2$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah ke bentuk $y = mx + k$: garis pertama $y = -ax + 2$ ($m_1 = -a$), garis kedua $y = cx - 3$ ($m_2 = c$).</li>" +
                  '<li>Syarat dua garis saling tegak lurus: <span class="text-red-600 font-bold">$m_1 \\cdot m_2 = -1 \\implies (-a)(c) = -1 \\implies ac = 1$</span>.</li>' +
                  "<li>Garis $y = bx + d$ sejajar sumbu-$x$ (datar, $b = 0$) dan lewat $(0, 1)$ ($d = 1$).</li>" +
                  '<li>Hitung target: $b + ac - d = 0 + 1 - 1 =$ <span class="text-red-600 font-bold">$0$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Diketahui garis $y + ax - 2 = 0$ dan garis $y = cx - 3$ berpotongan saling tegak lurus di suatu titik pada sumbu-$x$ negatif. Selain itu, garis $y = bx + d$ memotong sumbu-$y$ positif di titik $(0, 3)$ dan sejajar terhadap sumbu-$x$. Nilai dari $b + a \\times c - d$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$-2$" },
                { id: "OPT_B", html: "$-1$" },
                { id: "OPT_C", html: "$0$" },
                { id: "OPT_D", html: "$1$" },
                { id: "OPT_E", html: "$2$" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah ke bentuk $y = mx + k$: garis pertama $y = -ax + 2$ ($m_1 = -a$), garis kedua $y = cx - 3$ ($m_2 = c$).</li>" +
                  '<li>Syarat dua garis saling tegak lurus: <span class="text-red-600 font-bold">$m_1 \\cdot m_2 = -1 \\implies (-a)(c) = -1 \\implies ac = 1$</span>.</li>' +
                  "<li>Garis $y = bx + d$ sejajar sumbu-$x$ (datar, $b = 0$) dan lewat $(0, 3)$ ($d = 3$).</li>" +
                  '<li>Hitung target: $b + ac - d = 0 + 1 - 3 =$ <span class="text-red-600 font-bold">$-2$</span>.</li>' +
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
        // No. 19 -> W4-PK-L4-01 (Bervarian A & B + INLINE SVG Kubus)
        {
          item_id: "W4-PK-L4-01",
          level: 4,
          topik: "Geometri & Pengukuran",
          subtopik: "Jarak Dua Titik pada Kubus (Dimensi Tiga)",
          format: "PG_5",
          t_min: 10,
          t_soft: 90,
          shuffle: true,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 11)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui kubus $ABCD.EFGH$ dengan panjang rusuk $4$. Titik $L$ terletak tepat pada pertengahan rusuk $EH$, dan titik $K$ terletak pada diagonal ruang $AG$ sehingga $AK : KG = 1 : 3$.</p>" +
                SVG_NO_19 +
                "<p>Jarak antara titik $K$ dan titik $L$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$2\\sqrt{2}$" },
                { id: "OPT_B", html: "$3$" },
                { id: "OPT_C", html: "$3\\sqrt{2}$" },
                { id: "OPT_D", html: "$\\sqrt{11}$" },
                { id: "OPT_E", html: "$2\\sqrt{3}$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai jurus cepat <span class="text-red-600 font-bold">Koordinat Ruang 3D</span>: letakkan $A(0,0,0)$, $B(4,0,0)$, $D(0,4,0)$, $E(0,0,4)$, $G(4,4,4)$, $H(0,4,4)$.</li>' +
                  "<li>Karena $AK : KG = 1 : 3$, maka $K = \\frac{1}{4}G = (1, 1, 1)$. Titik tengah $EH$: $L(0, 2, 4)$.</li>" +
                  '<li>Hitung jarak: $KL = \\sqrt{(1 - 0)^2 + (1 - 2)^2 + (1 - 4)^2} = \\sqrt{1 + 1 + 9} =$ <span class="text-red-600 font-bold">$\\sqrt{11}$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Diketahui kubus $ABCD.EFGH$ dengan panjang rusuk $8$. Titik $L$ terletak tepat pada pertengahan rusuk $EH$, dan titik $K$ terletak pada diagonal ruang $AG$ sehingga $AK : KG = 1 : 3$.</p>" +
                SVG_NO_19 +
                "<p>Jarak antara titik $K$ dan titik $L$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$4\\sqrt{2}$" },
                { id: "OPT_B", html: "$6$" },
                { id: "OPT_C", html: "$6\\sqrt{2}$" },
                { id: "OPT_D", html: "$2\\sqrt{11}$" },
                { id: "OPT_E", html: "$4\\sqrt{3}$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai jurus cepat <span class="text-red-600 font-bold">Koordinat Ruang 3D</span>: letakkan $A(0,0,0)$, $E(0,0,8)$, $G(8,8,8)$, $H(0,8,8)$.</li>' +
                  "<li>Karena $AK : KG = 1 : 3$, maka $K = \\frac{1}{4}G = (2, 2, 2)$. Titik tengah $EH$: $L(0, 4, 8)$.</li>" +
                  '<li>Hitung jarak: $KL = \\sqrt{(2 - 0)^2 + (2 - 4)^2 + (2 - 8)^2} = \\sqrt{4 + 4 + 36} = \\sqrt{44} =$ <span class="text-red-600 font-bold">$2\\sqrt{11}$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 20 -> W4-PK-L4-02 (Non-Varian — P vs Q, shuffle: false)
        {
          item_id: "W4-PK-L4-02",
          level: 4,
          topik: "Aljabar & Fungsi",
          subtopik: "Solusi Positif SPLDV (P vs Q)",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 13)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui sistem persamaan linear:</p>" +
                '<p class="text-center py-1">$\\begin{cases} ax + y = 5 \\\\ 2x - y = 1 \\end{cases}$</p>' +
                "<p>Jika sistem tersebut memiliki solusi $(x, y)$ dengan $x > 0$ dan $y > 0$, manakah hubungan yang tepat antara kuantitas $P$ dan $Q$ berikut?</p>" +
                pqTable("Nilai $a$", "$2$"),
              options: [
                { id: "OPT_A", html: "Kuantitas $P$ lebih dari kuantitas $Q$." },
                { id: "OPT_B", html: "Kuantitas $P$ kurang dari kuantitas $Q$." },
                { id: "OPT_C", html: "Kuantitas $P$ sama dengan kuantitas $Q$." },
                { id: "OPT_D", html: "Kuantitas $P$ dua kali kuantitas $Q$." },
                { id: "OPT_E", html: "Tidak dapat ditentukan hubungan antara kuantitas $P$ dan $Q$." }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Jumlahkan kedua persamaan: $(a + 2)x = 6 \\implies x = \\frac{6}{a + 2}$. Syarat $x &gt; 0 \\implies a &gt; -2$.</li>" +
                  "<li>Syarat $y = 2x - 1 &gt; 0 \\implies x &gt; \\frac{1}{2} \\implies \\frac{6}{a + 2} &gt; \\frac{1}{2} \\implies a + 2 &lt; 12 \\implies a &lt; 10$.</li>" +
                  '<li>Maka rentang $a$ adalah <span class="text-red-600 font-bold">$-2 &lt; a &lt; 10$</span>. Karena $a$ bisa bernilai $0 &lt; 2$, $a = 2$, atau $a = 5 &gt; 2$, hubungan $P$ dan $Q$ <span class="text-red-600 font-bold">tidak dapat ditentukan (Opsi E)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 21 -> W4-PK-L4-03 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W4-PK-L4-03",
          level: 4,
          topik: "Aljabar & Fungsi",
          subtopik: "Persamaan Fungsional Bilangan Bulat",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 90,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 14)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui fungsi $f(x) = x^2 + bx$. Jika $f(a + b) = f(a) + f(b) + f(3)$, dengan $a$ dan $b$ adalah bilangan bulat positif serta $a > b$, maka nilai $a$ sama dengan ... <em>(Ketik hanya bilangan bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("6"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Jabarkan $f(a + b) = (a + b)^2 + b(a + b) = (a^2 + ab) + (b^2 + b^2) + 2ab = f(a) + f(b) + 2ab$.</li>" +
                  '<li>Samakan dengan soal: <span class="text-red-600 font-bold">$2ab = f(3) = 9 + 3b \\implies b(2a - 3) = 9$</span>.</li>' +
                  '<li>Cek pasangan faktor positif $9$: $(b, 2a - 3) = (1, 9) \\implies b = 1,\\; a = 6$ ($6 &gt; 1$ valid!); $(3, 3) \\implies a = b = 3$ (gagal); $(9, 1) \\implies a = 2 &lt; 9$ (gagal).</li>' +
                  '<li>Jadi nilai $a =$ <span class="text-red-600 font-bold">$6$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Diketahui fungsi $f(x) = x^2 + bx$. Jika $f(a + b) = f(a) + f(b) + f(5)$, dengan $a$ dan $b$ adalah bilangan bulat positif serta $a > b$, maka nilai $a$ sama dengan ... <em>(Ketik hanya bilangan bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("15"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Jabarkan $f(a + b) = (a + b)^2 + b(a + b) = (a^2 + ab) + (b^2 + b^2) + 2ab = f(a) + f(b) + 2ab$.</li>" +
                  '<li>Samakan dengan soal: <span class="text-red-600 font-bold">$2ab = f(5) = 25 + 5b \\implies b(2a - 5) = 25$</span>.</li>' +
                  '<li>Cek pasangan faktor positif $25$: $(b, 2a - 5) = (1, 25) \\implies b = 1,\\; a = 15$ ($15 &gt; 1$ valid!); $(5, 5) \\implies a = b = 5$ (gagal); $(25, 1) \\implies a = 3 &lt; 25$ (gagal).</li>' +
                  '<li>Jadi nilai $a =$ <span class="text-red-600 font-bold">$15$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 22 -> W4-PK-L4-04 (Bervarian A & B — P vs Q, shuffle: false)
        {
          item_id: "W4-PK-L4-04",
          level: 4,
          topik: "Aljabar & Fungsi",
          subtopik: "Invers Fungsi & Pertidaksamaan (P vs Q)",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 15)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Fungsi $f(x) = x + 2m$ untuk $x \\in \\mathbb{R}$ memiliki invers $f^{-1}$ yang memenuhi persamaan $f^{-1}(1 + m^2) = 9$. Manakah hubungan yang tepat antara kuantitas $P$ dan $Q$ berikut?</p>" +
                pqTable("$m$", "$-4$"),
              options: [
                { id: "OPT_A", html: "Kuantitas $P$ lebih kecil dari $Q$." },
                { id: "OPT_B", html: "Kuantitas $P$ lebih besar dari $Q$." },
                { id: "OPT_C", html: "Kuantitas $P$ sama dengan $Q$." },
                { id: "OPT_D", html: "Kuantitas $P$ dua kali dari $Q$." },
                { id: "OPT_E", html: "Tidak dapat ditentukan hubungan antara $P$ dan $Q$." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ubah invers: <span class="text-red-600 font-bold">$f^{-1}(1 + m^2) = 9 \\iff f(9) = 1 + m^2$</span>.</li>' +
                  "<li>Substitusi $x = 9$: $9 + 2m = 1 + m^2 \\implies m^2 - 2m - 8 = 0 \\implies (m - 4)(m + 2) = 0 \\implies m = 4$ atau $m = -2$.</li>" +
                  '<li>Awas jebakan Opsi E! Meskipun $m$ punya $2$ nilai, <span class="text-red-600 font-bold">kedua nilainya ($4$ dan $-2$) sama-sama lebih besar dari $Q = -4$</span>! Jadi pasti <span class="text-red-600 font-bold">$P &gt; Q$ (Opsi B)</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Fungsi $f(x) = x + 2m$ untuk $x \\in \\mathbb{R}$ memiliki invers $f^{-1}$ yang memenuhi persamaan $f^{-1}(m^2 + 3) = 6$. Manakah hubungan yang tepat antara kuantitas $P$ dan $Q$ berikut?</p>" +
                pqTable("$m$", "$-2$"),
              options: [
                { id: "OPT_A", html: "Kuantitas $P$ lebih kecil dari $Q$." },
                { id: "OPT_B", html: "Kuantitas $P$ lebih besar dari $Q$." },
                { id: "OPT_C", html: "Kuantitas $P$ sama dengan $Q$." },
                { id: "OPT_D", html: "Kuantitas $P$ dua kali dari $Q$." },
                { id: "OPT_E", html: "Tidak dapat ditentukan hubungan antara $P$ dan $Q$." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ubah invers: <span class="text-red-600 font-bold">$f^{-1}(m^2 + 3) = 6 \\iff f(6) = m^2 + 3$</span>.</li>' +
                  "<li>Substitusi $x = 6$: $6 + 2m = m^2 + 3 \\implies m^2 - 2m - 3 = 0 \\implies (m - 3)(m + 1) = 0 \\implies m = 3$ atau $m = -1$.</li>" +
                  '<li>Awas jebakan Opsi E! Meskipun $m$ punya $2$ nilai, <span class="text-red-600 font-bold">kedua nilainya ($3$ dan $-1$) sama-sama lebih besar dari $Q = -2$</span>! Jadi pasti <span class="text-red-600 font-bold">$P &gt; Q$ (Opsi B)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 23 -> W4-PK-L4-05 (Non-Varian — PGK_TABEL Benar/Salah)
        {
          item_id: "W4-PK-L4-05",
          level: 4,
          topik: "Bilangan",
          subtopik: "Evaluasi Keterbagian Bilangan Berpangkat",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 90,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-5 Prosus Inten (PK No. 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Tentukan apakah setiap pernyataan keterbagian bilangan berpangkat berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                { id: "R1", html: "Bilangan $4^{50} + 4^{51}$ habis dibagi $10$." },
                { id: "R2", html: "Bilangan $7^{100} + 7^{102}$ habis dibagi $10$." },
                { id: "R3", html: "Bilangan $3^{100} + 3^{101}$ habis dibagi $10$." },
                { id: "R4", html: "Bilangan $6^{99} + 4^{99}$ habis dibagi $10$." }
              ],
              ansB64: _e("1B-2B-3S-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> $4^{50}(1 + 4) = 5 \\cdot 4^{50} = 10 \\cdot 2^{99}$ (habis dibagi $10$).</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Benar</span>):</strong> $7^{100}(1 + 49) = 50 \\cdot 7^{100}$ (habis dibagi $10$).</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Salah</span>):</strong> $3^{100}(1 + 3) = 4 \\cdot 3^{100}$ (tidak punya faktor $5$, digit satuannya $4$).</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Digit satuan $6^{99}$ selalu $6$; digit satuan $4^{\\text{ganjil}}$ selalu $4 \\implies 6 + 4 = 10$ (satuan $0$).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 24 -> W4-PK-L4-06 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W4-PK-L4-06",
          level: 4,
          topik: "Analisis Data & Peluang",
          subtopik: "Statistika Dua Variabel Terurut",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (PK No. 9)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Tujuh bilangan bulat terurut dari yang terkecil ke terbesar, yaitu $3,\\; 5,\\; 6,\\; 7,\\; 9,\\; x,\\; y$, memiliki rata-rata $8$ dan jangkauan $11$. Berapakah nilai $x$? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("12"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari nilai terbesar $y$ dari jangkauan: <span class="text-red-600 font-bold">$y - 3 = 11 \\implies y = 14$</span>.</li>' +
                  "<li>Jumlah seluruh $7$ data $= 7 \\times 8 = 56$.</li>" +
                  '<li>Maka $x = 56 - (3 + 5 + 6 + 7 + 9 + 14) = 56 - 44 =$ <span class="text-red-600 font-bold">$12$</span> (cek urutan $9 \\le 12 \\le 14$ valid!).</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Tujuh bilangan bulat terurut dari yang terkecil ke terbesar, yaitu $4,\\; 6,\\; 7,\\; 8,\\; 10,\\; x,\\; y$, memiliki rata-rata $9$ dan jangkauan $12$. Berapakah nilai $x$? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("12"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari nilai terbesar $y$ dari jangkauan: <span class="text-red-600 font-bold">$y - 4 = 12 \\implies y = 16$</span>.</li>' +
                  "<li>Jumlah seluruh $7$ data $= 7 \\times 9 = 63$.</li>" +
                  '<li>Maka $x = 63 - (4 + 6 + 7 + 8 + 10 + 16) = 63 - 51 =$ <span class="text-red-600 font-bold">$12$</span> (cek urutan $10 \\le 12 \\le 16$ valid!).</li>' +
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
        // No. 25 -> W4-PK-L5-01 (Non-Varian — Kecukupan Data, shuffle: false)
        {
          item_id: "W4-PK-L5-01",
          level: 5,
          topik: "Aljabar & Fungsi",
          subtopik: "Kecukupan Data Akar Real Fungsi Kuadrat",
          format: "PG_5",
          t_min: 10,
          t_soft: 100,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 19)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Fungsi $f$ dan $g$ dengan variabel real didefinisikan sebagai $f(x) = ax^2 + 5x$ dan $g(x) = bx - 6$, untuk bilangan asli $a$ dan $b$ tertentu ($a, b \\in \\{1, 2, 3, \\dots\\}$). Apakah terdapat bilangan real $c$ sehingga $f(c) = g(2)$?</p>" +
                "<p>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) $a + 2b < 5$</li>" +
                  "<li>(2) $a = 2$</li>" +
                "</ol>",
              options: [
                { id: "OPT_A", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
                { id: "OPT_B", html: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
                { id: "OPT_C", html: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
                { id: "OPT_D", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
                { id: "OPT_E", html: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Syarat ada $c \\in \\mathbb{R}$ pada $ac^2 + 5c + (6 - 2b) = 0$ adalah diskriminan <span class="text-red-600 font-bold">$D = 25 - 4a(6 - 2b) = 25 + 8ab - 24a \\ge 0$</span>.</li>' +
                  "<li><strong>Uji (1) SAJA ($a + 2b &lt; 5,\\; a, b \\ge 1$):</strong> Ada $2$ pasangan valid, yaitu $(a, b) = (1, 1) \\implies D = 9 \\ge 0$ (YA) dan $(2, 1) \\implies D = -7 &lt; 0$ (TIDAK) $\\rightarrow$ tidak cukup.</li>" +
                  "<li><strong>Uji (2) SAJA ($a = 2$):</strong> $D = 16b - 23$; untuk $b = 1$ (TIDAK), untuk $b = 2$ (YA) $\\rightarrow$ tidak cukup.</li>" +
                  '<li><strong>Gabung (1) &amp; (2):</strong> $a = 2$ dan $2 + 2b &lt; 5 \\implies b = 1$ (tunggal!) $\\implies D = -7 &lt; 0$ (<span class="text-red-600 font-bold">PASTI TIDAK ADA $\\rightarrow$ CUKUP!</span>). Jawaban: <span class="text-red-600 font-bold">Opsi C</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 26 -> W4-PK-L5-02 (Non-Varian — Kecukupan Data, shuffle: false)
        {
          item_id: "W4-PK-L5-02",
          level: 5,
          topik: "Bilangan",
          subtopik: "Kecukupan Data Perbandingan Pangkat Bilangan Negatif",
          format: "PG_5",
          t_min: 10,
          t_soft: 95,
          shuffle: false,
          passage_id: "",
          source_label: "TO-5 Prosus Inten (PK No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Untuk bilangan real $a$ tertentu, di antara tiga bilangan $a$, $\\sqrt[5]{a}$, dan $a^5$, apakah $a^5$ merupakan bilangan yang paling kecil?</p>" +
                "<p>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) $-1 < a < -\\dfrac{1}{16}$</li>" +
                  "<li>(2) $-2 < a < 0$</li>" +
                "</ol>",
              options: [
                { id: "OPT_A", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
                { id: "OPT_B", html: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
                { id: "OPT_C", html: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
                { id: "OPT_D", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
                { id: "OPT_E", html: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat sifat bilangan negatif di antara $-1$ dan $0$: misal $a = -\\frac{1}{32}$, maka $\\sqrt[5]{a} = -\\frac{1}{2}$ (terkecil), $a = -\\frac{1}{32}$, dan <span class="text-red-600 font-bold">$a^5 = -\\frac{1}{32^5}$ (TERBESAR!)</span>.</li>' +
                  '<li><strong>Uji (1) SAJA ($-1 &lt; a &lt; -\\frac{1}{16}$):</strong> Seluruh nilai $a$ berada di $(-1, 0)$, sehingga $a^5$ pasti terbesar $\\implies$ jawaban pertanyaan &ldquo;apakah $a^5$ terkecil?&rdquo; adalah <span class="text-red-600 font-bold">PASTI TIDAK (CUKUP!)</span>.</li>' +
                  '<li><strong>Uji (2) SAJA ($-2 &lt; a &lt; 0$):</strong> Jika $a = -1{,}5$ maka $a^5$ terkecil (YA); jika $a = -0{,}5$ maka $a^5$ terbesar (TIDAK) $\\rightarrow$ tidak cukup. Jawaban: <span class="text-red-600 font-bold">Opsi A</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 27 -> W4-PK-L5-03 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W4-PK-L5-03",
          level: 5,
          topik: "Geometri & Pengukuran",
          subtopik: "Jarak Dua Titik Dimensi Tiga",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 95,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (PK No. 11)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui kubus $ABCD.EFGH$ dengan panjang rusuk $6$. Titik $M$ terletak tepat di pertengahan rusuk $BC$ dan titik $N$ terletak pada diagonal ruang $AG$ dengan perbandingan $AN : NG = 1 : 2$. Nilai dari $MN^2$ (kuadrat jarak titik $M$ dan $N$) adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("21"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Pasang koordinat dengan $A(0,0,0)$ dan $G(6,6,6)$: karena $AN : NG = 1 : 2$, maka $N = \\frac{1}{3}G = (2, 2, 2)$.</li>" +
                  "<li>Titik tengah $BC$ antara $B(6,0,0)$ dan $C(6,6,0)$ adalah $M(6, 3, 0)$.</li>" +
                  '<li>Hitung $MN^2 = (6 - 2)^2 + (3 - 2)^2 + (0 - 2)^2 = 16 + 1 + 4 =$ <span class="text-red-600 font-bold">$21$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Diketahui kubus $ABCD.EFGH$ dengan panjang rusuk $6$. Titik $M$ terletak tepat di pertengahan rusuk $CG$ dan titik $N$ terletak pada diagonal ruang $AG$ dengan perbandingan $AN : NG = 1 : 2$. Nilai dari $MN^2$ (kuadrat jarak titik $M$ dan $N$) adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("33"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Pasang koordinat dengan $A(0,0,0)$ dan $G(6,6,6)$: karena $AN : NG = 1 : 2$, maka $N = \\frac{1}{3}G = (2, 2, 2)$.</li>" +
                  "<li>Titik tengah $CG$ antara $C(6,6,0)$ dan $G(6,6,6)$ adalah $M(6, 6, 3)$.</li>" +
                  '<li>Hitung $MN^2 = (6 - 2)^2 + (6 - 2)^2 + (3 - 2)^2 = 16 + 16 + 1 =$ <span class="text-red-600 font-bold">$33$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 28 -> W4-PK-L5-04 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W4-PK-L5-04",
          level: 5,
          topik: "Aljabar & Fungsi",
          subtopik: "Cacah Nilai Parameter SPLDV Positif",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 95,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (PK No. 13)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sistem persamaan linear $ax + 2y = 8$ dan $3x - y = 2$ memiliki solusi $(x, y)$ dengan $x > 0$ dan $y > 0$. Berapakah banyak bilangan bulat $a$ yang memenuhi syarat tersebut? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("17"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Dari $y = 3x - 2$, substitusi ke persamaan pertama: $ax + 2(3x - 2) = 8 \\implies (a + 6)x = 12 \\implies x = \\frac{12}{a + 6}$.</li>" +
                  '<li>Syarat $x &gt; 0 \\implies a + 6 &gt; 0 \\implies$ <span class="text-red-600 font-bold">$a &gt; -6$</span>.</li>' +
                  '<li>Syarat $y = 3x - 2 &gt; 0 \\implies x &gt; \\frac{2}{3} \\implies \\frac{12}{a + 6} &gt; \\frac{2}{3} \\implies a + 6 &lt; 18 \\implies$ <span class="text-red-600 font-bold">$a &lt; 12$</span>.</li>' +
                  '<li>Bilangan bulat $a$ dari $-5$ s.d. $11$ ada $11 - (-5) + 1 =$ <span class="text-red-600 font-bold">$17$</span> bilangan.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sistem persamaan linear $ax + 2y = 10$ dan $2x - y = 2$ memiliki solusi $(x, y)$ dengan $x > 0$ dan $y > 0$. Berapakah banyak bilangan bulat $a$ yang memenuhi syarat tersebut? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("13"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Dari $y = 2x - 2$, substitusi ke persamaan pertama: $ax + 2(2x - 2) = 10 \\implies (a + 4)x = 14 \\implies x = \\frac{14}{a + 4}$.</li>" +
                  '<li>Syarat $x &gt; 0 \\implies a + 4 &gt; 0 \\implies$ <span class="text-red-600 font-bold">$a &gt; -4$</span>.</li>' +
                  '<li>Syarat $y = 2x - 2 &gt; 0 \\implies x &gt; 1 \\implies \\frac{14}{a + 4} &gt; 1 \\implies a + 4 &lt; 14 \\implies$ <span class="text-red-600 font-bold">$a &lt; 10$</span>.</li>' +
                  '<li>Bilangan bulat $a$ dari $-3$ s.d. $9$ ada $9 - (-3) + 1 =$ <span class="text-red-600 font-bold">$13$</span> bilangan.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 29 -> W4-PK-L5-05 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W4-PK-L5-05",
          level: 5,
          topik: "Aljabar & Fungsi",
          subtopik: "Pasangan Bulat Persamaan Fungsional",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (PK No. 14)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui fungsi $f(x) = x^2 + bx$ memenuhi $f(a + b) = f(a) + f(b) + 12$ untuk bilangan bulat positif $a$ dan $b$. Berapakah banyak pasangan terurut $(a, b)$ yang memenuhi persamaan tersebut? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("4"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Sederhanakan dengan identitas: <span class="text-red-600 font-bold">$f(a + b) - f(a) - f(b) = 2ab$</span>.</li>' +
                  "<li>Maka $2ab = 12 \\implies ab = 6$.</li>" +
                  '<li>Daftar semua pasangan bulat positif $(a, b)$: $(1, 6),\\; (2, 3),\\; (3, 2),\\; (6, 1) \\rightarrow$ ada <span class="text-red-600 font-bold">$4$ pasangan</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Diketahui fungsi $f(x) = x^2 + bx$ memenuhi $f(a + b) = f(a) + f(b) + 24$ untuk bilangan bulat positif $a$ dan $b$. Berapakah banyak pasangan terurut $(a, b)$ yang memenuhi persamaan tersebut? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("6"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Sederhanakan dengan identitas: <span class="text-red-600 font-bold">$f(a + b) - f(a) - f(b) = 2ab$</span>.</li>' +
                  "<li>Maka $2ab = 24 \\implies ab = 12$.</li>" +
                  '<li>Daftar semua pasangan bulat positif $(a, b)$: $(1, 12),\\; (2, 6),\\; (3, 4),\\; (4, 3),\\; (6, 2),\\; (12, 1) \\rightarrow$ ada <span class="text-red-600 font-bold">$6$ pasangan</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 30 -> W4-PK-L5-06 (Non-Varian — PGK_TABEL Benar/Salah)
        {
          item_id: "W4-PK-L5-06",
          level: 5,
          topik: "Geometri & Pengukuran",
          subtopik: "Evaluasi Menyeluruh Lingkaran",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 100,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (PK No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah lingkaran berpusat di titik $O$ memiliki jari-jari $12\\text{ cm}$. Titik $A$ dan $B$ terletak pada lingkaran sehingga panjang busur minor $AB = 4\\pi\\text{ cm}$, sedangkan titik $C$ terletak pada busur mayor $AB$.</p>" +
                "<p>Tentukan apakah setiap pernyataan berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                { id: "R1", html: "Besar sudut pusat $\\angle AOB$ adalah $60^\\circ$." },
                { id: "R2", html: "Besar sudut keliling $\\angle ACB$ adalah $30^\\circ$." },
                { id: "R3", html: "Panjang tali busur $AB$ sama dengan $12\\text{ cm}$." },
                { id: "R4", html: "Luas juring minor $AOB$ adalah $48\\text{ cm}^2$." }
              ],
              ansB64: _e("1B-2B-3B-4S"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Keliling lingkaran $= 2\\pi(12) = 24\\pi\\text{ cm}$, sehingga rasio juring $= \\frac{4\\pi}{24\\pi} = \\frac{1}{6}$.</li>" +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> $\\angle AOB = \\frac{1}{6} \\times 360^\\circ = 60^\\circ$.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Benar</span>):</strong> $\\angle ACB = \\frac{1}{2}\\angle AOB = 30^\\circ$.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> Karena $OA = OB = 12$ dan $\\angle AOB = 60^\\circ$, $\\triangle AOB$ sama sisi, sehingga $AB = 12\\text{ cm}$.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Salah</span>):</strong> Luas juring $= \\frac{1}{6}\\pi(12)^2 =$ <span class="text-red-600 font-bold">$24\\pi\\text{ cm}^2$</span>, bukan $48\\text{ cm}^2$!</li>' +
                "</ol>"
              )
            }
          }
        }
      ]
    }
  };
})();
// END_OF_QUESTIONS_W4_PK_VERIFIED