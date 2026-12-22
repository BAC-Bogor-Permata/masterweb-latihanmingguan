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
     HELPER INLINE SVG GEOMETRI RESPONSIF (8 DIAGRAM: NO. 11, 15, 16, 17, 18, 19, 21, 22)
  ========================================================================== */

  // No. 11: Segitiga sudut luar q° dan r° (Set A: p° - 10° | Set B: p° - 12°)
  function svgNo11(subLabel) {
    return (
      '<svg viewBox="0 0 280 185" class="mx-auto my-3 max-w-[260px] w-full h-auto" role="img" aria-label="Diagram sudut luar segitiga">' +
        '<line x1="20" y1="158" x2="265" y2="158" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" />' +
        '<line x1="24" y1="158" x2="145" y2="62" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" />' +
        '<line x1="100" y1="14" x2="225" y2="158" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" />' +
        '<text x="52" y="149" font-size="15" font-style="italic" fill="#0f172a">p&deg;</text>' +
        '<text x="145" y="149" font-size="14" font-style="italic" fill="#0f172a">' + subLabel + '</text>' +
        '<text x="108" y="60" font-size="15" font-style="italic" fill="#0f172a">q&deg;</text>' +
        '<text x="232" y="149" font-size="15" font-style="italic" fill="#0f172a">r&deg;</text>' +
      '</svg>'
    );
  }

  // No. 15: Diagram Venn 3 himpunan A, B, C dengan arsiran tepat pada A - (B U C)
  var SVG_NO_15 =
    '<svg viewBox="0 0 260 240" class="mx-auto my-3 max-w-[260px] w-full h-auto" role="img" aria-label="Diagram Venn tiga himpunan A, B, C">' +
      '<defs>' +
        '<mask id="venn-mask-w2-pk-15">' +
          '<rect x="0" y="0" width="260" height="240" fill="black" />' +
          '<circle cx="88" cy="84" r="60" fill="white" />' +
          '<circle cx="110" cy="148" r="60" fill="black" />' +
          '<circle cx="164" cy="112" r="60" fill="black" />' +
        '</mask>' +
      '</defs>' +
      '<circle cx="88" cy="84" r="60" fill="#cbd5e1" mask="url(#venn-mask-w2-pk-15)" />' +
      '<circle cx="88" cy="84" r="60" fill="none" stroke="#1e293b" stroke-width="2.2" />' +
      '<circle cx="110" cy="148" r="60" fill="none" stroke="#1e293b" stroke-width="2.2" />' +
      '<circle cx="164" cy="112" r="60" fill="none" stroke="#1e293b" stroke-width="2.2" />' +
      '<text x="22" y="34" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">A</text>' +
      '<text x="104" y="228" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">B</text>' +
      '<text x="230" y="117" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">C</text>' +
    '</svg>';

  // No. 16: Kesebangunan segitiga siku-siku pada koordinat (label Set A & Set B dinamis)
  function svgNo16(lblA, lblD, lblB, lblE) {
    return (
      '<svg viewBox="0 0 260 250" class="mx-auto my-3 max-w-[260px] w-full h-auto" role="img" aria-label="Diagram koordinat segitiga sebangun ABE dan BDC">' +
        '<polygon points="44,212 184,212 44,36" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />' +
        '<polygon points="114,212 184,212 184,124" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />' +
        '<polyline points="44,200 56,200 56,212" fill="none" stroke="#475569" stroke-width="1.4" />' +
        '<polyline points="172,212 172,200 184,200" fill="none" stroke="#475569" stroke-width="1.4" />' +
        '<text x="44" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#0f172a">' + lblE + '</text>' +
        '<text x="192" y="122" text-anchor="start" font-size="13" font-weight="600" fill="#0f172a">C(p, q)</text>' +
        '<text x="40" y="232" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">' + lblA + '</text>' +
        '<text x="114" y="232" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">' + lblD + '</text>' +
        '<text x="188" y="232" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">' + lblB + '</text>' +
      '</svg>'
    );
  }

  // No. 17: Dua garis mendatar a dan b dipotong dua garis miring membentuk x dan y
  var SVG_NO_17 =
    '<svg viewBox="0 0 280 185" class="mx-auto my-3 max-w-[260px] w-full h-auto" role="img" aria-label="Diagram dua garis a dan b dipotong dua transversal">' +
      '<line x1="16" y1="48" x2="246" y2="48" stroke="#1e293b" stroke-width="2.2" />' +
      '<line x1="16" y1="124" x2="246" y2="124" stroke="#1e293b" stroke-width="2.2" />' +
      '<line x1="46" y1="12" x2="112" y2="176" stroke="#1e293b" stroke-width="2.2" />' +
      '<line x1="222" y1="12" x2="96" y2="176" stroke="#1e293b" stroke-width="2.2" />' +
      '<text x="254" y="53" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">a</text>' +
      '<text x="254" y="129" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">b</text>' +
      '<text x="22" y="40" font-size="14" font-weight="600" fill="#0f172a">40&deg;</text>' +
      '<text x="104" y="150" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">x</text>' +
      '<text x="150" y="114" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">y</text>' +
    '</svg>';

  // No. 18: Lingkaran pusat O dengan segitiga PQR (Set A: 60° & 15° | Set B: 50° & 20°)
  function svgNo18(degP, degQ) {
    return (
      '<svg viewBox="0 0 260 235" class="mx-auto my-3 max-w-[260px] w-full h-auto" role="img" aria-label="Diagram lingkaran pusat O dengan segitiga PQR">' +
        '<circle cx="130" cy="118" r="88" fill="none" stroke="#1e293b" stroke-width="2.2" />' +
        '<polygon points="45,142 184,48 202,168" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />' +
        '<line x1="130" y1="118" x2="184" y2="48" stroke="#1e293b" stroke-width="2" />' +
        '<line x1="130" y1="118" x2="202" y2="168" stroke="#1e293b" stroke-width="2" />' +
        '<circle cx="130" cy="118" r="3.8" fill="#0f172a" />' +
        '<text x="26" y="148" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">P</text>' +
        '<text x="190" y="39" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">Q</text>' +
        '<text x="210" y="182" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">R</text>' +
        '<text x="112" y="135" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">O</text>' +
        '<text x="64" y="140" font-size="13.5" font-weight="600" fill="#0f172a">' + degP + '</text>' +
        '<text x="136" y="75" font-size="13.5" font-weight="600" fill="#0f172a">' + degQ + '</text>' +
      '</svg>'
    );
  }

  // No. 19: Persegi ABCD dipotong dua garis sejajar w bersudut 45°
  var SVG_NO_19 =
    '<svg viewBox="0 0 240 235" class="mx-auto my-3 max-w-[250px] w-full h-auto" role="img" aria-label="Diagram persegi ABCD dibagi dua garis sejajar w bersudut 45 derajat">' +
      '<rect x="44" y="34" width="152" height="152" fill="none" stroke="#1e293b" stroke-width="2.2" />' +
      '<line x1="72" y1="34" x2="196" y2="158" stroke="#1e293b" stroke-width="2.2" />' +
      '<line x1="44" y1="62" x2="168" y2="186" stroke="#1e293b" stroke-width="2.2" />' +
      '<text x="28" y="28" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">A</text>' +
      '<text x="202" y="28" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">B</text>' +
      '<text x="202" y="204" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">C</text>' +
      '<text x="26" y="204" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">D</text>' +
      '<text x="89" y="53" font-size="13" font-weight="600" fill="#0f172a">45&deg;</text>' +
      '<text x="126" y="179" font-size="13" font-weight="600" fill="#0f172a">45&deg;</text>' +
      '<text x="142" y="96" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">w</text>' +
      '<text x="90" y="138" font-size="16" font-style="italic" font-weight="600" fill="#0f172a">w</text>' +
    '</svg>';

  // No. 21: Segitiga sama kaki ABC dengan D di AB, E di CD, dan tanda AC = BC = BE
  var SVG_NO_21 =
    '<svg viewBox="0 0 280 190" class="mx-auto my-3 max-w-[260px] w-full h-auto" role="img" aria-label="Diagram segitiga ABC dengan AC sama dengan BC sama dengan BE">' +
      '<polygon points="32,158 248,158 140,30" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round" />' +
      '<line x1="140" y1="30" x2="92" y2="158" stroke="#1e293b" stroke-width="2" />' +
      '<line x1="248" y1="158" x2="112" y2="104" stroke="#1e293b" stroke-width="2" />' +
      '<line x1="80" y1="90" x2="92" y2="98" stroke="#1e293b" stroke-width="2" />' +
      '<line x1="188" y1="98" x2="200" y2="90" stroke="#1e293b" stroke-width="2" />' +
      '<line x1="176" y1="138" x2="184" y2="124" stroke="#1e293b" stroke-width="2" />' +
      '<text x="18" y="174" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">A</text>' +
      '<text x="86" y="176" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">D</text>' +
      '<text x="254" y="174" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">B</text>' +
      '<text x="135" y="22" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">C</text>' +
      '<text x="94" y="106" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">E</text>' +
    '</svg>';

  // No. 22: Kesebangunan garis sejajar bertingkat PQ // TU // SR
  var SVG_NO_22 =
    '<svg viewBox="0 0 280 205" class="mx-auto my-3 max-w-[260px] w-full h-auto" role="img" aria-label="Diagram garis sejajar PQ, TU, dan SR dengan perpotongan PR dan QS">' +
      '<line x1="48" y1="34" x2="156" y2="34" stroke="#1e293b" stroke-width="2.2" />' +
      '<line x1="84" y1="112" x2="156" y2="112" stroke="#1e293b" stroke-width="2.2" />' +
      '<line x1="28" y1="172" x2="244" y2="172" stroke="#1e293b" stroke-width="2.2" />' +
      '<line x1="156" y1="34" x2="28" y2="172" stroke="#1e293b" stroke-width="2.2" />' +
      '<line x1="48" y1="34" x2="244" y2="172" stroke="#1e293b" stroke-width="2.2" />' +
      '<text x="32" y="26" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">P</text>' +
      '<text x="162" y="26" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">Q</text>' +
      '<text x="64" y="117" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">T</text>' +
      '<text x="164" y="117" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">U</text>' +
      '<text x="14" y="190" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">S</text>' +
      '<text x="248" y="190" font-size="15" font-style="italic" font-weight="600" fill="#0f172a">R</text>' +
    '</svg>';

  // Helper tabel perbandingan P vs Q Tailwind bersih (No. 8, 14, 20)
  function pqTable(pHtml, qHtml) {
    return (
      '<div class="overflow-x-auto my-3">' +
        '<table class="w-full max-w-md mx-auto text-sm border border-slate-300 border-collapse rounded-lg overflow-hidden">' +
          '<thead>' +
            '<tr class="bg-slate-100 text-slate-800">' +
              '<th class="border border-slate-300 px-4 py-2 text-center font-bold w-2/3">$P$</th>' +
              '<th class="border border-slate-300 px-4 py-2 text-center font-bold w-1/3">$Q$</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody>' +
            '<tr class="bg-white">' +
              '<td class="border border-slate-300 px-4 py-2.5 text-center">' + pHtml + '</td>' +
              '<td class="border border-slate-300 px-4 py-2.5 text-center font-semibold">' + qHtml + '</td>' +
            '</tr>' +
          '</tbody>' +
        '</table>' +
      '</div>'
    );
  }

  /* ==========================================================================
     BANK SOAL W2_PK — 30 BUTIR LENGKAP (6 SOAL x 5 LEVEL + 22 VARIAN SET B)
  ========================================================================== */
  window.LATIHAN_BANK["W2_PK"] = {
    week_id: "W2",
    subtes: "PK",
    subtes_name: "Pengetahuan Kuantitatif",
    levels: {
      /* ======================================================================
         LEVEL 1 — FONDASI SANGAT DASAR (No. 1 s.d. No. 6)
      ====================================================================== */
      1: [
        // No. 1 -> W2-PK-L1-01 (Bervarian A & B)
        {
          item_id: "W2-PK-L1-01",
          level: 1,
          topik: "Bilangan",
          subtopik: "Operasi Terdefinisi",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 9)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Untuk bilangan bulat $a$, $b$, dan $c$, didefinisikan operasi baru:</p>" +
                '<p class="text-center font-semibold py-1">$[a, b, c] = 2a \\times (b - c)$</p>' +
                "<p>Nilai dari $[3, 4, -5]$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$56$" },
                { id: "OPT_B", html: "$6$" },
                { id: "OPT_C", html: "$-3$" },
                { id: "OPT_D", html: "$54$" },
                { id: "OPT_E", html: "$-6$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cocokkan posisi hurufnya: $a = 3$, $b = 4$, dan $c = -5$.</li>" +
                  '<li>Hati-hati tanda minus ganda! <span class="text-red-600 font-bold">$b - c = 4 - (-5) = 4 + 5 = 9$</span>.</li>' +
                  '<li>Hitung total: $2(3) \\times 9 = 6 \\times 9 =$ <span class="text-red-600 font-bold">$54$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Untuk bilangan bulat $a$, $b$, dan $c$, didefinisikan operasi baru:</p>" +
                '<p class="text-center font-semibold py-1">$[a, b, c] = 2a \\times (b - c)$</p>' +
                "<p>Nilai dari $[4, 3, -2]$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$8$" },
                { id: "OPT_B", html: "$16$" },
                { id: "OPT_C", html: "$32$" },
                { id: "OPT_D", html: "$40$" },
                { id: "OPT_E", html: "$48$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Cocokkan posisi hurufnya: $a = 4$, $b = 3$, dan $c = -2$.</li>" +
                  '<li>Hati-hati tanda minus ganda! <span class="text-red-600 font-bold">$b - c = 3 - (-2) = 3 + 2 = 5$</span>.</li>' +
                  '<li>Hitung total: $2(4) \\times 5 = 8 \\times 5 =$ <span class="text-red-600 font-bold">$40$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 2 -> W2-PK-L1-02 (Bervarian A & B)
        {
          item_id: "W2-PK-L1-02",
          level: 1,
          topik: "Bilangan",
          subtopik: "Urutan Operasi Hitung",
          format: "PG_5",
          t_min: 8,
          t_soft: 45,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 5)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jika bilangan $A$ memenuhi persamaan $12 : A \\times 2 = 2$, maka nilai $A$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$12$" },
                { id: "OPT_B", html: "$6$" },
                { id: "OPT_C", html: "$3$" },
                { id: "OPT_D", html: "$1$" },
                { id: "OPT_E", html: "$4$" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat aturan urutan operasi setara ($:$ dan $\\times$): <span class="text-red-600 font-bold">kerjakan dari kiri ke kanan</span>, yaitu $(12 : A) \\times 2 = 2$.</li>' +
                  '<li>Bagi kedua ruas dengan $2$: $12 : A = 1 \\implies$ <span class="text-red-600 font-bold">$A = 12$</span>.</li>' +
                  "<li>Awas jebakan $3$: jangan mengalikan $A \\times 2$ dulu sebelum membagi $12$!</li>" +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jika bilangan $A$ memenuhi persamaan $18 : A \\times 3 = 6$, maka nilai $A$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$9$" },
                { id: "OPT_B", html: "$6$" },
                { id: "OPT_C", html: "$3$" },
                { id: "OPT_D", html: "$2$" },
                { id: "OPT_E", html: "$1$" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat aturan urutan operasi setara ($:$ dan $\\times$): <span class="text-red-600 font-bold">kerjakan dari kiri ke kanan</span>, yaitu $(18 : A) \\times 3 = 6$.</li>' +
                  '<li>Bagi kedua ruas dengan $3$: $18 : A = 2 \\implies$ <span class="text-red-600 font-bold">$A = 9$</span>.</li>' +
                  "<li>Awas jebakan $1$: jangan mengalikan $A \\times 3$ dulu sebelum membagi $18$!</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 3 -> W2-PK-L1-03 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W2-PK-L1-03",
          level: 1,
          topik: "Aljabar & Himpunan",
          subtopik: "Survei Himpunan Dasar",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 55,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PK No. 14)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Di sebuah kelas yang terdiri atas $40$ siswa, tercatat $24$ siswa menyukai Matematika, $20$ siswa menyukai Bahasa Inggris, dan $6$ siswa tidak menyukai keduanya. Berapakah banyak siswa yang menyukai kedua mata pelajaran tersebut? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("10"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai rumus cepat diagram Venn 2 himpunan: <span class="text-red-600 font-bold">$\\text{Total} = A + B - \\text{Keduanya} + \\text{Tidak Keduanya}$</span>.</li>' +
                  "<li>Masukkan angka soal: $40 = 24 + 20 - x + 6 \\implies 40 = 50 - x$.</li>" +
                  '<li>Didapat $x = 50 - 40 =$ <span class="text-red-600 font-bold">$10$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Di sebuah kelas yang terdiri atas $50$ siswa, tercatat $30$ siswa menyukai Fisika, $25$ siswa menyukai Kimia, dan $7$ siswa tidak menyukai keduanya. Berapakah banyak siswa yang menyukai kedua mata pelajaran tersebut? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("12"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai rumus cepat diagram Venn 2 himpunan: <span class="text-red-600 font-bold">$\\text{Total} = A + B - \\text{Keduanya} + \\text{Tidak Keduanya}$</span>.</li>' +
                  "<li>Masukkan angka soal: $50 = 30 + 25 - x + 7 \\implies 50 = 62 - x$.</li>" +
                  '<li>Didapat $x = 62 - 50 =$ <span class="text-red-600 font-bold">$12$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 4 -> W2-PK-L1-04 (Bervarian A & B)
        {
          item_id: "W2-PK-L1-04",
          level: 1,
          topik: "Aljabar & Himpunan",
          subtopik: "Operasi Selisih & Komplemen Himpunan",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PK No. 16)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui himpunan semesta $S = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$, himpunan $A = \\{1, 2, 3, 4, 5\\}$, dan himpunan $B = \\{4, 5, 6, 7\\}$. Banyak anggota himpunan $A - B$ (anggota $A$ yang bukan anggota $B$) adalah ...</p>",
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
                  '<li>Ingat arti $A - B$: <span class="text-red-600 font-bold">ambil anggota $A$, lalu buang semua anggota yang juga ada di $B$</span> (irisannya).</li>' +
                  '<li>Irisan $A \\cap B = \\{4, 5\\}$. Sisanya di $A$ adalah $\\{1, 2, 3\\}$, jadi ada <span class="text-red-600 font-bold">$3$ anggota</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Diketahui himpunan semesta $S = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$, himpunan $A = \\{1, 2, 3, 4, 5, 6\\}$, dan himpunan $B = \\{5, 6, 7, 8\\}$. Banyak anggota himpunan $A - B$ (anggota $A$ yang bukan anggota $B$) adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$1$" },
                { id: "OPT_B", html: "$2$" },
                { id: "OPT_C", html: "$3$" },
                { id: "OPT_D", html: "$4$" },
                { id: "OPT_E", html: "$5$" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ingat arti $A - B$: <span class="text-red-600 font-bold">ambil anggota $A$, lalu buang semua anggota yang juga ada di $B$</span> (irisannya).</li>' +
                  '<li>Irisan $A \\cap B = \\{5, 6\\}$. Sisanya di $A$ adalah $\\{1, 2, 3, 4\\}$, jadi ada <span class="text-red-600 font-bold">$4$ anggota</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 5 -> W2-PK-L1-05 (Bervarian A & B)
        {
          item_id: "W2-PK-L1-05",
          level: 1,
          topik: "Geometri & Pengukuran",
          subtopik: "Teorema Pythagoras & Luas Segitiga",
          format: "PG_5",
          t_min: 8,
          t_soft: 55,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PK No. 3 & No. 4)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui segitiga siku-siku $ABC$ siku-siku di titik $B$ dengan panjang sisi $AB = 6\\text{ cm}$ dan $BC = 8\\text{ cm}$. Panjang sisi miring $AC$ dan luas $\\triangle ABC$ berturut-turut adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$10\\text{ cm}$ dan $48\\text{ cm}^2$" },
                { id: "OPT_B", html: "$10\\text{ cm}$ dan $24\\text{ cm}^2$" },
                { id: "OPT_C", html: "$14\\text{ cm}$ dan $24\\text{ cm}^2$" },
                { id: "OPT_D", html: "$12\\text{ cm}$ dan $36\\text{ cm}^2$" },
                { id: "OPT_E", html: "$10\\text{ cm}$ dan $30\\text{ cm}^2$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Gunakan Tripel Pythagoras kelipatan $(3, 4, 5)$: sisi $(6, 8, 10)$, jadi <span class="text-red-600 font-bold">$AC = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$</span>.</li>' +
                  '<li>Hitung luas segitiga: $L = \\frac{1}{2} \\times \\text{alas} \\times \\text{tinggi} = \\frac{1}{2} \\times 6 \\times 8 =$ <span class="text-red-600 font-bold">$24\\text{ cm}^2$</span> (awas jebakan $48\\text{ cm}^2$ yang lupa dibagi $2$!).</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Diketahui segitiga siku-siku $ABC$ siku-siku di titik $B$ dengan panjang sisi $AB = 9\\text{ cm}$ dan $BC = 12\\text{ cm}$. Panjang sisi miring $AC$ dan luas $\\triangle ABC$ berturut-turut adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$15\\text{ cm}$ dan $108\\text{ cm}^2$" },
                { id: "OPT_B", html: "$15\\text{ cm}$ dan $54\\text{ cm}^2$" },
                { id: "OPT_C", html: "$21\\text{ cm}$ dan $54\\text{ cm}^2$" },
                { id: "OPT_D", html: "$18\\text{ cm}$ dan $72\\text{ cm}^2$" },
                { id: "OPT_E", html: "$15\\text{ cm}$ dan $60\\text{ cm}^2$" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Gunakan Tripel Pythagoras kelipatan $3\\times$ dari $(3, 4, 5)$: sisi $(9, 12, 15)$, jadi <span class="text-red-600 font-bold">$AC = \\sqrt{9^2 + 12^2} = 15\\text{ cm}$</span>.</li>' +
                  '<li>Hitung luas segitiga: $L = \\frac{1}{2} \\times \\text{alas} \\times \\text{tinggi} = \\frac{1}{2} \\times 9 \\times 12 =$ <span class="text-red-600 font-bold">$54\\text{ cm}^2$</span> (awas jebakan $108\\text{ cm}^2$ yang lupa dibagi $2$!).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 6 -> W2-PK-L1-06 (Bervarian A & B)
        {
          item_id: "W2-PK-L1-06",
          level: 1,
          topik: "Geometri & Pengukuran",
          subtopik: "Sudut Dalam & Luar Segitiga",
          format: "PG_5",
          t_min: 8,
          t_soft: 50,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PK No. 11)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Pada segitiga $ABC$, diketahui besar $\\angle A = 50^\\circ$ dan $\\angle B = 65^\\circ$. Jika sisi $BC$ diperpanjang melewati titik $C$ hingga titik $D$, maka besar sudut luar $\\angle ACD$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$65^\\circ$" },
                { id: "OPT_B", html: "$105^\\circ$" },
                { id: "OPT_C", html: "$115^\\circ$" },
                { id: "OPT_D", html: "$125^\\circ$" },
                { id: "OPT_E", html: "$130^\\circ$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai teorema cepat Sudut Luar Segitiga: besar sudut luar di $C$ langsung sama dengan <span class="text-red-600 font-bold">jumlah dua sudut dalam lainnya ($\\angle A + \\angle B$)</span>.</li>' +
                  '<li>Hitung langsung: $\\angle ACD = 50^\\circ + 65^\\circ =$ <span class="text-red-600 font-bold">$115^\\circ$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Pada segitiga $ABC$, diketahui besar $\\angle A = 45^\\circ$ dan $\\angle B = 75^\\circ$. Jika sisi $BC$ diperpanjang melewati titik $C$ hingga titik $D$, maka besar sudut luar $\\angle ACD$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$60^\\circ$" },
                { id: "OPT_B", html: "$110^\\circ$" },
                { id: "OPT_C", html: "$120^\\circ$" },
                { id: "OPT_D", html: "$130^\\circ$" },
                { id: "OPT_E", html: "$135^\\circ$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai teorema cepat Sudut Luar Segitiga: besar sudut luar di $C$ langsung sama dengan <span class="text-red-600 font-bold">jumlah dua sudut dalam lainnya ($\\angle A + \\angle B$)</span>.</li>' +
                  '<li>Hitung langsung: $\\angle ACD = 45^\\circ + 75^\\circ =$ <span class="text-red-600 font-bold">$120^\\circ$</span>.</li>' +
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
        // No. 7 -> W2-PK-L2-01 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W2-PK-L2-01",
          level: 2,
          topik: "Bilangan",
          subtopik: "Perkalian Pecahan Berpola Teleskopik",
          format: "ISIAN_ANGKA",
          t_min: 8,
          t_soft: 60,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PK No. 6)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jika hasil perkalian pecahan berikut dinyatakan dalam bentuk pecahan paling sederhana $\\dfrac{a}{b}$ (dengan $a, b$ bilangan bulat positif dan $\\text{FPB}(a, b) = 1$):</p>" +
                '<p class="text-center py-1">$\\left(1 - \\dfrac{1}{2}\\right)\\left(1 - \\dfrac{1}{3}\\right)\\left(1 - \\dfrac{1}{4}\\right) \\cdots \\left(1 - \\dfrac{1}{10}\\right) = \\dfrac{a}{b},$</p>' +
                "<p>maka nilai dari $a + b$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("11"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung isi setiap tanda kurung dulu: $\\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} \\times \\cdots \\times \\frac{9}{10}$.</li>" +
                  '<li>Gunakan <span class="text-red-600 font-bold">trik coret diagonal (teleskopik)</span>: penyebut $2$ coret dengan pembilang $2$, $3$ dengan $3$, dst. sampai $9$.</li>' +
                  '<li>Hanya tersisa ujung depan dan ujung belakang: <span class="text-red-600 font-bold">$\\frac{1}{10}$</span>, jadi $a = 1$, $b = 10 \\implies a + b =$ <span class="text-red-600 font-bold">$11$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jika hasil perkalian pecahan berikut dinyatakan dalam bentuk pecahan paling sederhana $\\dfrac{a}{b}$ (dengan $a, b$ bilangan bulat positif dan $\\text{FPB}(a, b) = 1$):</p>" +
                '<p class="text-center py-1">$\\left(1 - \\dfrac{1}{2}\\right)\\left(1 - \\dfrac{1}{3}\\right)\\left(1 - \\dfrac{1}{4}\\right) \\cdots \\left(1 - \\dfrac{1}{15}\\right) = \\dfrac{a}{b},$</p>' +
                "<p>maka nilai dari $a + b$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("16"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung isi setiap tanda kurung dulu: $\\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} \\times \\cdots \\times \\frac{14}{15}$.</li>" +
                  '<li>Gunakan <span class="text-red-600 font-bold">trik coret diagonal (teleskopik)</span>: penyebut $2$ coret dengan pembilang $2$, $3$ dengan $3$, dst. sampai $14$.</li>' +
                  '<li>Hanya tersisa ujung depan dan ujung belakang: <span class="text-red-600 font-bold">$\\frac{1}{15}$</span>, jadi $a = 1$, $b = 15 \\implies a + b =$ <span class="text-red-600 font-bold">$16$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 8 -> W2-PK-L2-02 (Bervarian A & B — PG_5 P vs Q, shuffle: false)
        {
          item_id: "W2-PK-L2-02",
          level: 2,
          topik: "Aljabar & Himpunan",
          subtopik: "Himpunan & Perbandingan Kuantitas (P vs Q)",
          format: "PG_5",
          t_min: 8,
          t_soft: 65,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PK No. 14)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Dari $100$ siswa SMA yang disurvei mengenai hobi olahraga, sebanyak $60$ siswa menyukai basket, $50$ siswa menyukai futsal, dan $20$ siswa menyukai keduanya.</p>" +
                "<p>Manakah hubungan yang benar antara kuantitas $P$ dan $Q$ berikut berdasarkan informasi yang diberikan?</p>" +
                pqTable("Banyak siswa yang tidak menyukai basket maupun futsal", "$15$"),
              options: [
                { id: "OPT_A", html: "$P > Q$" },
                { id: "OPT_B", html: "$P < Q$" },
                { id: "OPT_C", html: "$P = Q$" },
                { id: "OPT_D", html: "$P = 2Q$" },
                { id: "OPT_E", html: "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari pilihan di atas." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung banyak siswa yang menyukai minimal satu olahraga: $n(B \\cup F) = 60 + 50 - 20 = 90$ siswa.</li>" +
                  '<li>Maka banyak siswa yang tidak menyukai keduanya: <span class="text-red-600 font-bold">$P = 100 - 90 = 10$</span>.</li>' +
                  '<li>Bandingkan dengan $Q = 15$: karena $10 \\lt 15$, maka <span class="text-red-600 font-bold">$P \\lt Q$ (Opsi B)</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Dari $120$ siswa SMA yang disurvei mengenai hobi olahraga, sebanyak $70$ siswa menyukai basket, $60$ siswa menyukai futsal, dan $30$ siswa menyukai keduanya.</p>" +
                "<p>Manakah hubungan yang benar antara kuantitas $P$ dan $Q$ berikut berdasarkan informasi yang diberikan?</p>" +
                pqTable("Banyak siswa yang tidak menyukai basket maupun futsal", "$15$"),
              options: [
                { id: "OPT_A", html: "$P > Q$" },
                { id: "OPT_B", html: "$P < Q$" },
                { id: "OPT_C", html: "$P = Q$" },
                { id: "OPT_D", html: "$P = 2Q$" },
                { id: "OPT_E", html: "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari pilihan di atas." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung banyak siswa yang menyukai minimal satu olahraga: $n(B \\cup F) = 70 + 60 - 30 = 100$ siswa.</li>" +
                  '<li>Maka banyak siswa yang tidak menyukai keduanya: <span class="text-red-600 font-bold">$P = 120 - 100 = 20$</span>.</li>' +
                  '<li>Bandingkan dengan $Q = 15$: karena $20 \\gt 15$, maka <span class="text-red-600 font-bold">$P \\gt Q$ (Opsi A)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 9 -> W2-PK-L2-03 (Non-Varian — Pernyataan 1-4, shuffle: false)
        {
          item_id: "W2-PK-L2-03",
          level: 2,
          topik: "Aljabar & Himpunan",
          subtopik: "Ekuivalensi Operasi Himpunan",
          format: "PG_5",
          t_min: 8,
          t_soft: 65,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PK No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Jika $A^c$ menyatakan komplemen himpunan $A$ terhadap semesta $S$, manakah dari keempat notasi himpunan berikut yang menyatakan daerah yang berada di dalam $A$ tetapi tidak berada di dalam $B$?</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) $A - B$</li>" +
                  "<li>(2) $A \\cap B^c$</li>" +
                  "<li>(3) $(A^c \\cup B)^c$</li>" +
                  "<li>(4) $A \\cup B^c$</li>" +
                "</ol>",
              options: [
                { id: "OPT_A", html: "(1), (2), dan (3) SAJA yang benar." },
                { id: "OPT_B", html: "(1) dan (3) SAJA yang benar." },
                { id: "OPT_C", html: "(2) dan (4) SAJA yang benar." },
                { id: "OPT_D", html: "HANYA (4) yang benar." },
                { id: "OPT_E", html: "SEMUA pilihan benar." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Definisi baku daerah "di dalam $A$ tetapi bukan $B$": <span class="text-red-600 font-bold">$A - B \\equiv A \\cap B^c$</span>, jadi (1) dan (2) pasti benar.</li>' +
                  '<li>Cek (3) dengan <span class="text-red-600 font-bold">Hukum De Morgan</span>: $(A^c \\cup B)^c = (A^c)^c \\cap B^c = A \\cap B^c \\rightarrow$ (3) BENAR.</li>' +
                  '<li>Cek (4): $A \\cup B^c$ ikut mengambil seluruh daerah di luar $A$ dan $B \\rightarrow$ (4) Salah. Jadi <span class="text-red-600 font-bold">(1), (2), dan (3) SAJA yang benar (Opsi A)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 10 -> W2-PK-L2-04 (Bervarian A & B)
        {
          item_id: "W2-PK-L2-04",
          level: 2,
          topik: "Geometri & Pengukuran",
          subtopik: "Kesebangunan Segitiga Siku-Siku",
          format: "PG_5",
          t_min: 8,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PK No. 2 & No. 3)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui $\\triangle PQR$ sebangun dengan $\\triangle KLM$, dengan sudut siku-siku berturut-turut di titik $Q$ dan titik $L$. Jika panjang $PQ = 6\\text{ cm}$, $QR = 8\\text{ cm}$, dan $KL = 9\\text{ cm}$, maka luas $\\triangle KLM$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$36\\text{ cm}^2$" },
                { id: "OPT_B", html: "$48\\text{ cm}^2$" },
                { id: "OPT_C", html: "$54\\text{ cm}^2$" },
                { id: "OPT_D", html: "$72\\text{ cm}^2$" },
                { id: "OPT_E", html: "$108\\text{ cm}^2$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari faktor skala kesebangunan dari sisi yang bersesuaian: <span class="text-red-600 font-bold">$k = \\frac{KL}{PQ} = \\frac{9}{6} = \\frac{3}{2}$</span>.</li>' +
                  "<li>Hitung sisi $LM = \\frac{3}{2} \\times QR = \\frac{3}{2} \\times 8 = 12\\text{ cm}$.</li>" +
                  '<li>Luas $\\triangle KLM = \\frac{1}{2} \\times KL \\times LM = \\frac{1}{2} \\times 9 \\times 12 =$ <span class="text-red-600 font-bold">$54\\text{ cm}^2$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Diketahui $\\triangle PQR$ sebangun dengan $\\triangle KLM$, dengan sudut siku-siku berturut-turut di titik $Q$ dan titik $L$. Jika panjang $PQ = 4\\text{ cm}$, $QR = 6\\text{ cm}$, dan $KL = 6\\text{ cm}$, maka luas $\\triangle KLM$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$18\\text{ cm}^2$" },
                { id: "OPT_B", html: "$24\\text{ cm}^2$" },
                { id: "OPT_C", html: "$27\\text{ cm}^2$" },
                { id: "OPT_D", html: "$36\\text{ cm}^2$" },
                { id: "OPT_E", html: "$54\\text{ cm}^2$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari faktor skala kesebangunan dari sisi yang bersesuaian: <span class="text-red-600 font-bold">$k = \\frac{KL}{PQ} = \\frac{6}{4} = \\frac{3}{2}$</span>.</li>' +
                  "<li>Hitung sisi $LM = \\frac{3}{2} \\times QR = \\frac{3}{2} \\times 6 = 9\\text{ cm}$.</li>" +
                  '<li>Luas $\\triangle KLM = \\frac{1}{2} \\times KL \\times LM = \\frac{1}{2} \\times 6 \\times 9 =$ <span class="text-red-600 font-bold">$27\\text{ cm}^2$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 11 -> W2-PK-L2-05 (Bervarian A & B + INLINE SVG)
        {
          item_id: "W2-PK-L2-05",
          level: 2,
          topik: "Geometri & Pengukuran",
          subtopik: "Sudut Luar Segitiga",
          format: "PG_5",
          t_min: 8,
          t_soft: 60,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 11)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan gambar segitiga berikut! Dua sudut dalamnya berukuran $p^\\circ$ dan $(p - 10)^\\circ$, sedangkan sudut luar di titik puncak berukuran $q^\\circ$.</p>" +
                svgNo11("p&deg; &minus; 10&deg;") +
                "<p>Jika $q = 72^\\circ$, maka nilai $p$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$38^\\circ$" },
                { id: "OPT_B", html: "$58^\\circ$" },
                { id: "OPT_C", html: "$41^\\circ$" },
                { id: "OPT_D", html: "$51^\\circ$" },
                { id: "OPT_E", html: "$48^\\circ$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai rumus cepat sudut luar segitiga: <span class="text-red-600 font-bold">$q^\\circ = p^\\circ + (p^\\circ - 10^\\circ)$</span>.</li>' +
                  '<li>Substitusi $q = 72$: $72 = 2p - 10 \\implies 2p = 82 \\implies$ <span class="text-red-600 font-bold">$p = 41^\\circ$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Perhatikan gambar segitiga berikut! Dua sudut dalamnya berukuran $p^\\circ$ dan $(p - 12)^\\circ$, sedangkan sudut luar di titik puncak berukuran $q^\\circ$.</p>" +
                svgNo11("p&deg; &minus; 12&deg;") +
                "<p>Jika $q = 84^\\circ$, maka nilai $p$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$36^\\circ$" },
                { id: "OPT_B", html: "$42^\\circ$" },
                { id: "OPT_C", html: "$48^\\circ$" },
                { id: "OPT_D", html: "$52^\\circ$" },
                { id: "OPT_E", html: "$56^\\circ$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai rumus cepat sudut luar segitiga: <span class="text-red-600 font-bold">$q^\\circ = p^\\circ + (p^\\circ - 12^\\circ)$</span>.</li>' +
                  '<li>Substitusi $q = 84$: $84 = 2p - 12 \\implies 2p = 96 \\implies$ <span class="text-red-600 font-bold">$p = 48^\\circ$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 12 -> W2-PK-L2-06 (Non-Varian — Kecukupan Data, shuffle: false)
        {
          item_id: "W2-PK-L2-06",
          level: 2,
          topik: "Geometri & Pengukuran",
          subtopik: "Kecukupan Data Bangun Datar",
          format: "PG_5",
          t_min: 8,
          t_soft: 70,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan Pola Kecukupan Data TO-1 Prosus Inten (PK No. 19-20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Diketahui keliling sebuah persegi panjang adalah $28\\text{ cm}$ (dengan panjang lebih besar daripada lebarnya). Berapakah luas persegi panjang tersebut?</p>" +
                "<p>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) Panjang persegi panjang tersebut adalah $8\\text{ cm}$.</li>" +
                  "<li>(2) Selisih antara panjang dan lebar persegi panjang tersebut adalah $2\\text{ cm}$.</li>" +
                "</ol>",
              options: [
                { id: "OPT_A", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
                { id: "OPT_B", html: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
                { id: "OPT_C", html: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
                { id: "OPT_D", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
                { id: "OPT_E", html: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Dari keliling $2(p + l) = 28$, kita sudah punya modal awal: <span class="text-red-600 font-bold">$p + l = 14$</span>.</li>' +
                  '<li><strong>Uji (1) SAJA:</strong> $p = 8 \\implies l = 14 - 8 = 6 \\implies L = 8 \\times 6 = 48\\text{ cm}^2$ (<span class="text-red-600 font-bold">CUKUP</span>).</li>' +
                  '<li><strong>Uji (2) SAJA:</strong> Karena $p \\gt l$, maka $p - l = 2$. Gabungkan dengan $p + l = 14$: $2p = 16 \\implies p = 8,\\; l = 6 \\implies L = 48\\text{ cm}^2$ (<span class="text-red-600 font-bold">CUKUP</span>).</li>' +
                  '<li>Karena masing-masing cukup sendirian, jawabannya <span class="text-red-600 font-bold">Opsi D</span>.</li>' +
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
        // No. 13 -> W2-PK-L3-01 (Bervarian A & B)
        {
          item_id: "W2-PK-L3-01",
          level: 3,
          topik: "Bilangan",
          subtopik: "Operasi Pecahan & Pola Teleskopik",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 6)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jika $\\left(1 - \\dfrac{1}{2}\\right) \\times \\left(1 - \\dfrac{1}{3}\\right) \\times \\left(1 - \\dfrac{1}{4}\\right) \\times \\cdots \\times \\left(1 - \\dfrac{1}{2026}\\right) = \\dfrac{a}{b}$ dengan $\\dfrac{a}{b}$ merupakan pecahan paling sederhana, maka nilai dari $a + b$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$2023$" },
                { id: "OPT_B", html: "$2024$" },
                { id: "OPT_C", html: "$2025$" },
                { id: "OPT_D", html: "$2026$" },
                { id: "OPT_E", html: "$2027$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah isi tiap kurung menjadi pecahan tunggal: $\\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} \\times \\cdots \\times \\frac{2025}{2026}$.</li>" +
                  "<li>Coret secara diagonal ($2$ dengan $2$, $3$ dengan $3$, hingga $2025$ dengan $2025$).</li>" +
                  '<li>Tersisa pembilang pertama dan penyebut terakhir: <span class="text-red-600 font-bold">$\\frac{a}{b} = \\frac{1}{2026}$</span>.</li>' +
                  '<li>Maka $a + b = 1 + 2026 =$ <span class="text-red-600 font-bold">$2027$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jika $\\left(1 - \\dfrac{1}{2}\\right) \\times \\left(1 - \\dfrac{1}{3}\\right) \\times \\left(1 - \\dfrac{1}{4}\\right) \\times \\cdots \\times \\left(1 - \\dfrac{1}{2027}\\right) = \\dfrac{a}{b}$ dengan $\\dfrac{a}{b}$ merupakan pecahan paling sederhana, maka nilai dari $a + b$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$2024$" },
                { id: "OPT_B", html: "$2025$" },
                { id: "OPT_C", html: "$2026$" },
                { id: "OPT_D", html: "$2027$" },
                { id: "OPT_E", html: "$2028$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ubah isi tiap kurung menjadi pecahan tunggal: $\\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} \\times \\cdots \\times \\frac{2026}{2027}$.</li>" +
                  "<li>Coret secara diagonal ($2$ dengan $2$, $3$ dengan $3$, hingga $2026$ dengan $2026$).</li>" +
                  '<li>Tersisa pembilang pertama dan penyebut terakhir: <span class="text-red-600 font-bold">$\\frac{a}{b} = \\frac{1}{2027}$</span>.</li>' +
                  '<li>Maka $a + b = 1 + 2027 =$ <span class="text-red-600 font-bold">$2028$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 14 -> W2-PK-L3-02 (Bervarian A & B — P vs Q, shuffle: false)
        {
          item_id: "W2-PK-L3-02",
          level: 3,
          topik: "Aljabar & Himpunan",
          subtopik: "Survei Himpunan & Kuantitas (P vs Q)",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: false,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 14)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Hasil survei yang dilakukan terhadap $200$ orang menunjukkan data bahwa $60$ orang menyukai sepak bola dan $80$ orang menyukai bulu tangkis. Jika banyak orang yang tidak menyukai keduanya sama dengan dua kali banyak orang yang menyukai keduanya, manakah hubungan yang benar antara kuantitas $P$ dan $Q$ berikut berdasarkan informasi yang diberikan?</p>" +
                pqTable("Banyak orang yang tidak menyukai kedua olahraga tersebut", "$60$"),
              options: [
                { id: "OPT_A", html: "Kuantitas $P$ lebih dari atau sama dengan $2$ kali kuantitas $Q$." },
                { id: "OPT_B", html: "Kuantitas $P$ lebih dari kuantitas $Q$, tetapi kurang dari $2$ kali kuantitas $Q$." },
                { id: "OPT_C", html: "Kuantitas $P$ sama dengan kuantitas $Q$." },
                { id: "OPT_D", html: "Kuantitas $P$ kurang dari kuantitas $Q$." },
                { id: "OPT_E", html: "Tidak dapat ditentukan hubungan antara kuantitas $P$ dan $Q$." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Misalkan suka keduanya $= x$, maka tidak suka keduanya $= 2x$.</li>" +
                  '<li>Masukkan ke rumus semesta himpunan: <span class="text-red-600 font-bold">$200 = 60 + 80 - x + 2x$</span>.</li>' +
                  '<li>Sederhanakan: $200 = 140 + x \\implies x = 60$, sehingga <span class="text-red-600 font-bold">$P = 2x = 120$</span>.</li>' +
                  '<li>Bandingkan $P = 120$ dengan $Q = 60$: persis $P = 2Q$ (masuk kategori <span class="text-red-600 font-bold">$P \\ge 2Q$, Opsi A</span>).</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Hasil survei yang dilakukan terhadap $180$ orang menunjukkan data bahwa $70$ orang menyukai renang dan $50$ orang menyukai tenis. Jika banyak orang yang tidak menyukai keduanya sama dengan dua kali banyak orang yang menyukai keduanya, manakah hubungan yang benar antara kuantitas $P$ dan $Q$ berikut berdasarkan informasi yang diberikan?</p>" +
                pqTable("Banyak orang yang tidak menyukai kedua olahraga tersebut", "$70$"),
              options: [
                { id: "OPT_A", html: "Kuantitas $P$ lebih dari atau sama dengan $2$ kali kuantitas $Q$." },
                { id: "OPT_B", html: "Kuantitas $P$ lebih dari kuantitas $Q$, tetapi kurang dari $2$ kali kuantitas $Q$." },
                { id: "OPT_C", html: "Kuantitas $P$ sama dengan kuantitas $Q$." },
                { id: "OPT_D", html: "Kuantitas $P$ kurang dari kuantitas $Q$." },
                { id: "OPT_E", html: "Tidak dapat ditentukan hubungan antara kuantitas $P$ dan $Q$." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Misalkan suka keduanya $= x$, maka tidak suka keduanya $= 2x$.</li>" +
                  '<li>Masukkan ke rumus semesta himpunan: <span class="text-red-600 font-bold">$180 = 70 + 50 - x + 2x$</span>.</li>' +
                  '<li>Sederhanakan: $180 = 120 + x \\implies x = 60$, sehingga <span class="text-red-600 font-bold">$P = 2x = 120$</span>.</li>' +
                  '<li>Bandingkan $P = 120$ dengan $Q = 70$ dan $2Q = 140$: karena $70 \\lt 120 \\lt 140$, maka <span class="text-red-600 font-bold">$Q \\lt P \\lt 2Q$ (Opsi B)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 15 -> W2-PK-L3-03 (Non-Varian + INLINE SVG Venn 3 Lingkaran, shuffle: false)
        {
          item_id: "W2-PK-L3-03",
          level: 3,
          topik: "Aljabar & Himpunan",
          subtopik: "Operasi Himpunan Tiga Lingkaran & De Morgan",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: false,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Jika $A^c$ menyatakan komplemen dari himpunan $A$, perhatikan diagram Venn tiga himpunan $A, B, C$ yang saling beririsan berikut, dengan daerah yang diarsir adalah bagian himpunan $A$ yang tidak termasuk ke dalam $B$ maupun $C$.</p>" +
                SVG_NO_15 +
                "<p>Pernyataan yang menyatakan daerah yang diarsir pada diagram di atas adalah ...</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) $A - (B \\cup C)$</li>" +
                  "<li>(2) $A \\cap B^c \\cap C^c$</li>" +
                  "<li>(3) $(B \\cup C)^c \\cap A$</li>" +
                  "<li>(4) $A \\cap (B \\cup C)$</li>" +
                "</ol>",
              options: [
                { id: "OPT_A", html: "(1), (2), dan (3) SAJA yang benar." },
                { id: "OPT_B", html: "(1) dan (3) SAJA yang benar." },
                { id: "OPT_C", html: "(2) dan (4) SAJA yang benar." },
                { id: "OPT_D", html: "HANYA (4) yang benar." },
                { id: "OPT_E", html: "SEMUA pilihan benar." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Daerah arsiran adalah "hanya $A$" (masuk $A$, tetapi di luar gabungan $B \\cup C$), sehingga bentuk dasarnya <span class="text-red-600 font-bold">$A - (B \\cup C) \\rightarrow$ (1) Benar</span>.</li>' +
                  '<li>Ingat identitas selisih: $X - Y = X \\cap Y^c$, jadi $A - (B \\cup C) = A \\cap (B \\cup C)^c = (B \\cup C)^c \\cap A \\rightarrow$ <span class="text-red-600 font-bold">(3) Benar</span>.</li>' +
                  '<li>Pakai Hukum De Morgan: $(B \\cup C)^c = B^c \\cap C^c$, sehingga hasilnya <span class="text-red-600 font-bold">$A \\cap B^c \\cap C^c \\rightarrow$ (2) Benar</span>.</li>' +
                  '<li>Pernyataan (4) justru bagian putih di dalam $A$ (irisan). Jadi jawabannya <span class="text-red-600 font-bold">Opsi A</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 16 -> W2-PK-L3-04 (Bervarian A & B + INLINE SVG)
        {
          item_id: "W2-PK-L3-04",
          level: 3,
          topik: "Geometri & Pengukuran",
          subtopik: "Kesebangunan & Geometri Koordinat",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 2)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Pada bidang koordinat Kartesius berikut, diketahui $\\triangle ABE$ dan $\\triangle BDC$ sebangun (siku-siku di $A$ dan $B$), dengan $A(1, 2)$, $D(3, 2)$, $B(5, 2)$, $E(1, 14)$, serta $C(p, q)$ berada tepat di atas titik $B$.</p>" +
                svgNo16("A(1, 2)", "D(3, 2)", "B(5, 2)", "E(1, 14)") +
                "<p>Nilai dari $p + q$ sama dengan ...</p>",
              options: [
                { id: "OPT_A", html: "$9$" },
                { id: "OPT_B", html: "$10$" },
                { id: "OPT_C", html: "$11$" },
                { id: "OPT_D", html: "$12$" },
                { id: "OPT_E", html: "$13$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung panjang sisi tegak &amp; alas dari koordinat: $AB = 5 - 1 = 4$, $AE = 14 - 2 = 12$, dan $BD = 5 - 3 = 2$.</li>" +
                  '<li>Karena $C(p, q)$ lurus tegak di atas $B(5, 2)$, maka absisnya sama: <span class="text-red-600 font-bold">$p = 5$</span>.</li>' +
                  '<li>Pakai kesebangunan $\\triangle ABE \\sim \\triangle BDC$: <span class="text-red-600 font-bold">$\\frac{BC}{AE} = \\frac{BD}{AB} \\implies \\frac{BC}{12} = \\frac{2}{4} \\implies BC = 6$</span>.</li>' +
                  '<li>Maka $q = 2 + 6 = 8$, sehingga $p + q = 5 + 8 =$ <span class="text-red-600 font-bold">$13$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Pada bidang koordinat Kartesius berikut, diketahui $\\triangle ABE$ dan $\\triangle BDC$ sebangun (siku-siku di $A$ dan $B$), dengan $A(2, 1)$, $D(5, 1)$, $B(8, 1)$, $E(2, 13)$, serta $C(p, q)$ berada tepat di atas titik $B$.</p>" +
                svgNo16("A(2, 1)", "D(5, 1)", "B(8, 1)", "E(2, 13)") +
                "<p>Nilai dari $p + q$ sama dengan ...</p>",
              options: [
                { id: "OPT_A", html: "$11$" },
                { id: "OPT_B", html: "$12$" },
                { id: "OPT_C", html: "$13$" },
                { id: "OPT_D", html: "$14$" },
                { id: "OPT_E", html: "$15$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Hitung panjang sisi tegak &amp; alas dari koordinat: $AB = 8 - 2 = 6$, $AE = 13 - 1 = 12$, dan $BD = 8 - 5 = 3$.</li>" +
                  '<li>Karena $C(p, q)$ lurus tegak di atas $B(8, 1)$, maka absisnya sama: <span class="text-red-600 font-bold">$p = 8$</span>.</li>' +
                  '<li>Pakai kesebangunan $\\triangle ABE \\sim \\triangle BDC$: <span class="text-red-600 font-bold">$\\frac{BC}{AE} = \\frac{BD}{AB} \\implies \\frac{BC}{12} = \\frac{3}{6} \\implies BC = 6$</span>.</li>' +
                  '<li>Maka $q = 1 + 6 = 7$, sehingga $p + q = 8 + 7 =$ <span class="text-red-600 font-bold">$15$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 17 -> W2-PK-L3-05 (Non-Varian + INLINE SVG, Kecukupan Data, shuffle: false)
        {
          item_id: "W2-PK-L3-05",
          level: 3,
          topik: "Geometri & Pengukuran",
          subtopik: "Kecukupan Data Garis Sejajar & Sudut",
          format: "PG_5",
          t_min: 10,
          t_soft: 75,
          shuffle: false,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan gambar dua garis mendatar $a$ dan $b$ yang dipotong oleh dua garis miring yang berpotongan di bawah garis $b$ membentuk sudut $x$ berikut! Sudut luar kiri atas pada garis $a$ berukuran $40^\\circ$, dan sudut $y$ terletak di kanan atas perpotongan garis miring kedua dengan garis $b$.</p>" +
                SVG_NO_17 +
                "<p>Berapakah besar sudut $y$?</p>" +
                "<p>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) $a$ dan $b$ adalah dua garis yang sejajar.</li>" +
                  "<li>(2) $x = 60^\\circ$.</li>" +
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
                  '<li><strong>Uji (1) SAJA:</strong> Jika $a \\parallel b$, sudut sehadap di garis $b$ menjadi $40^\\circ$, sehingga di dalam segitiga kecil berlaku $40^\\circ + x + y = 180^\\circ$. Nilai $x$ belum tahu $\\rightarrow$ (1) saja <span class="text-red-600 font-bold">TIDAK CUKUP</span>.</li>' +
                  '<li><strong>Uji (2) SAJA:</strong> Jika hanya $x = 60^\\circ$ tanpa tahu $a \\parallel b$, sudut $40^\\circ$ di garis $a$ tidak boleh dipindahkan ke garis $b$ $\\rightarrow$ (2) saja <span class="text-red-600 font-bold">TIDAK CUKUP</span>.</li>' +
                  '<li><strong>Gabung (1) &amp; (2):</strong> $y = 180^\\circ - 40^\\circ - 60^\\circ = 80^\\circ$ (<span class="text-red-600 font-bold">CUKUP</span>). Jadi jawabannya <span class="text-red-600 font-bold">Opsi C</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 18 -> W2-PK-L3-06 (Bervarian A & B + INLINE SVG)
        {
          item_id: "W2-PK-L3-06",
          level: 3,
          topik: "Geometri & Pengukuran",
          subtopik: "Sudut Pusat & Sudut Keliling Lingkaran",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 8)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan gambar lingkaran dengan titik pusat $O$ di dalam $\\triangle PQR$ berikut! Diketahui $\\angle QPR = 60^\\circ$ dan $\\angle PQO = 15^\\circ$.</p>" +
                svgNo18("60&deg;", "15&deg;") +
                "<p>Besar sudut $\\angle PQR$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$120^\\circ$" },
                { id: "OPT_B", html: "$60^\\circ$" },
                { id: "OPT_C", html: "$90^\\circ$" },
                { id: "OPT_D", html: "$30^\\circ$" },
                { id: "OPT_E", html: "$45^\\circ$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai rumus <span class="text-red-600 font-bold">Sudut Pusat $= 2 \\times$ Sudut Keliling</span>: $\\angle QOR = 2 \\times \\angle QPR = 2 \\times 60^\\circ = 120^\\circ$.</li>' +
                  '<li>Perhatikan $\\triangle OQR$: karena $OQ = OR$ (sama-sama jari-jari), maka <span class="text-red-600 font-bold">$\\triangle OQR$ sama kaki</span>!</li>' +
                  "<li>Hitung $\\angle OQR = \\frac{180^\\circ - 120^\\circ}{2} = 30^\\circ$.</li>" +
                  '<li>Gabungkan: $\\angle PQR = \\angle PQO + \\angle OQR = 15^\\circ + 30^\\circ =$ <span class="text-red-600 font-bold">$45^\\circ$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Perhatikan gambar lingkaran dengan titik pusat $O$ di dalam $\\triangle PQR$ berikut! Diketahui $\\angle QPR = 50^\\circ$ dan $\\angle PQO = 20^\\circ$.</p>" +
                svgNo18("50&deg;", "20&deg;") +
                "<p>Besar sudut $\\angle PQR$ adalah ...</p>",
              options: [
                { id: "OPT_A", html: "$30^\\circ$" },
                { id: "OPT_B", html: "$45^\\circ$" },
                { id: "OPT_C", html: "$50^\\circ$" },
                { id: "OPT_D", html: "$55^\\circ$" },
                { id: "OPT_E", html: "$60^\\circ$" }
              ],
              ansB64: _e("OPT_E"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai rumus <span class="text-red-600 font-bold">Sudut Pusat $= 2 \\times$ Sudut Keliling</span>: $\\angle QOR = 2 \\times \\angle QPR = 2 \\times 50^\\circ = 100^\\circ$.</li>' +
                  '<li>Perhatikan $\\triangle OQR$: karena $OQ = OR$ (sama-sama jari-jari), maka <span class="text-red-600 font-bold">$\\triangle OQR$ sama kaki</span>!</li>' +
                  "<li>Hitung $\\angle OQR = \\frac{180^\\circ - 100^\\circ}{2} = 40^\\circ$.</li>" +
                  '<li>Gabungkan: $\\angle PQR = \\angle PQO + \\angle OQR = 20^\\circ + 40^\\circ =$ <span class="text-red-600 font-bold">$60^\\circ$</span>.</li>' +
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
        // No. 19 -> W2-PK-L4-01 (Bervarian A & B + INLINE SVG)
        {
          item_id: "W2-PK-L4-01",
          level: 4,
          topik: "Geometri & Pengukuran",
          subtopik: "Luas Bangun Datar & Pythagoras",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: true,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 1)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Pada gambar persegi $ABCD$ berikut, dua garis sejajar berukuran $w$ yang masing-masing membentuk sudut $45^\\circ$ dengan sisi persegi membagi daerah persegi menjadi tiga daerah yang luasnya sama.</p>" +
                SVG_NO_19 +
                "<p>Jika panjang sisi persegi $AB = 3$, maka panjang $w$ sama dengan ...</p>",
              options: [
                { id: "OPT_A", html: "$2\\sqrt{3}$" },
                { id: "OPT_B", html: "$\\sqrt{6}$" },
                { id: "OPT_C", html: "$\\sqrt{2}$" },
                { id: "OPT_D", html: "$3\\sqrt{2}$" },
                { id: "OPT_E", html: "$2\\sqrt{3} - \\sqrt{6}$" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung luas persegi $ABCD = 3 \\times 3 = 9$. Karena terbagi $3$ daerah sama luas, maka <span class="text-red-600 font-bold">luas tiap segitiga pojok $= \\frac{9}{3} = 3$</span>.</li>' +
                  "<li>Karena bersudut $45^\\circ$ dan siku-siku di $B$ &amp; $D$, kedua pojok adalah segitiga siku-siku sama kaki dengan sisi kaki $a$: $\\frac{1}{2}a^2 = 3 \\implies a^2 = 6 \\implies a = \\sqrt{6}$.</li>" +
                  '<li>Sisi miring $w$ pada segitiga siku-siku sama kaki adalah <span class="text-red-600 font-bold">$w = a\\sqrt{2} = \\sqrt{6} \\cdot \\sqrt{2} = \\sqrt{12} = 2\\sqrt{3}$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Pada gambar persegi $ABCD$ berikut, dua garis sejajar berukuran $w$ yang masing-masing membentuk sudut $45^\\circ$ dengan sisi persegi membagi daerah persegi menjadi tiga daerah yang luasnya sama.</p>" +
                SVG_NO_19 +
                "<p>Jika panjang sisi persegi $AB = 6$, maka panjang $w$ sama dengan ...</p>",
              options: [
                { id: "OPT_A", html: "$4\\sqrt{3}$" },
                { id: "OPT_B", html: "$2\\sqrt{6}$" },
                { id: "OPT_C", html: "$3\\sqrt{2}$" },
                { id: "OPT_D", html: "$6\\sqrt{2}$" },
                { id: "OPT_E", html: "$4\\sqrt{2}$" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Hitung luas persegi $ABCD = 6 \\times 6 = 36$. Karena terbagi $3$ daerah sama luas, maka <span class="text-red-600 font-bold">luas tiap segitiga pojok $= \\frac{36}{3} = 12$</span>.</li>' +
                  "<li>Karena bersudut $45^\\circ$ dan siku-siku di $B$ &amp; $D$, kedua pojok adalah segitiga siku-siku sama kaki dengan sisi kaki $a$: $\\frac{1}{2}a^2 = 12 \\implies a^2 = 24 \\implies a = \\sqrt{24}$.</li>" +
                  '<li>Sisi miring $w$ pada segitiga siku-siku sama kaki adalah <span class="text-red-600 font-bold">$w = a\\sqrt{2} = \\sqrt{24} \\cdot \\sqrt{2} = \\sqrt{48} = 4\\sqrt{3}$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 20 -> W2-PK-L4-02 (Bervarian A & B — P vs Q, shuffle: false)
        {
          item_id: "W2-PK-L4-02",
          level: 4,
          topik: "Aljabar & Himpunan",
          subtopik: "Optimasi Min-Maks Himpunan (P vs Q)",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 15)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jumlah penduduk pada suatu desa adalah $1.500$ orang. Diketahui $1.200$ orang memiliki sepeda motor dan $600$ orang memiliki mobil. Jika $a$ adalah jumlah minimum penduduk yang memiliki keduanya dan $b$ adalah jumlah maksimum penduduk yang tidak memiliki keduanya, manakah hubungan yang benar antara kuantitas $P$ dan $Q$ berikut?</p>" +
                pqTable("$a + b$", "$650$"),
              options: [
                { id: "OPT_A", html: "Kuantitas $P$ lebih dari atau sama dengan $2$ kali kuantitas $Q$." },
                { id: "OPT_B", html: "Kuantitas $P$ lebih dari kuantitas $Q$, tetapi kurang dari $2$ kali kuantitas $Q$." },
                { id: "OPT_C", html: "Kuantitas $P$ sama dengan kuantitas $Q$." },
                { id: "OPT_D", html: "Kuantitas $P$ kurang dari kuantitas $Q$." },
                { id: "OPT_E", html: "Tidak dapat ditentukan hubungan antara kuantitas $P$ dan $Q$." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari $a$ (irisan minimum): terjadi saat gabungan penuh ($1.500$), yaitu <span class="text-red-600 font-bold">$a = 1.200 + 600 - 1.500 = 300$</span>.</li>' +
                  '<li>Cari $b$ (tidak punya keduanya maksimum): terjadi saat semua pemilik mobil juga punya motor (himpunan kecil masuk seluruhnya ke himpunan besar), sehingga gabungan paling kecil $= 1.200 \\rightarrow$ <span class="text-red-600 font-bold">$b = 1.500 - 1.200 = 300$</span>.</li>' +
                  '<li>Maka $P = a + b = 300 + 300 = 600$. Karena $600 \\lt 650$, maka <span class="text-red-600 font-bold">$P \\lt Q$ (Opsi D)</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jumlah penduduk pada suatu desa adalah $1.000$ orang. Diketahui $750$ orang memiliki sepeda motor dan $450$ orang memiliki mobil. Jika $a$ adalah jumlah minimum penduduk yang memiliki keduanya dan $b$ adalah jumlah maksimum penduduk yang tidak memiliki keduanya, manakah hubungan yang benar antara kuantitas $P$ dan $Q$ berikut?</p>" +
                pqTable("$a + b$", "$400$"),
              options: [
                { id: "OPT_A", html: "Kuantitas $P$ lebih dari atau sama dengan $2$ kali kuantitas $Q$." },
                { id: "OPT_B", html: "Kuantitas $P$ lebih dari kuantitas $Q$, tetapi kurang dari $2$ kali kuantitas $Q$." },
                { id: "OPT_C", html: "Kuantitas $P$ sama dengan kuantitas $Q$." },
                { id: "OPT_D", html: "Kuantitas $P$ kurang dari kuantitas $Q$." },
                { id: "OPT_E", html: "Tidak dapat ditentukan hubungan antara kuantitas $P$ dan $Q$." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari $a$ (irisan minimum): terjadi saat gabungan penuh ($1.000$), yaitu <span class="text-red-600 font-bold">$a = 750 + 450 - 1.000 = 200$</span>.</li>' +
                  '<li>Cari $b$ (tidak punya keduanya maksimum): terjadi saat semua pemilik mobil juga punya motor, sehingga gabungan paling kecil $= 750 \\rightarrow$ <span class="text-red-600 font-bold">$b = 1.000 - 750 = 250$</span>.</li>' +
                  '<li>Maka $P = a + b = 200 + 250 = 450$. Karena $Q = 400$ dan $2Q = 800$ ($400 \\lt 450 \\lt 800$), maka <span class="text-red-600 font-bold">$Q \\lt P \\lt 2Q$ (Opsi B)</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 21 -> W2-PK-L4-03 (Non-Varian + INLINE SVG, Kecukupan Data, shuffle: false)
        {
          item_id: "W2-PK-L4-03",
          level: 4,
          topik: "Geometri & Pengukuran",
          subtopik: "Kecukupan Data Segitiga Sama Kaki",
          format: "PG_5",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 19)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan gambar $\\triangle ABC$ berikut! Titik $D$ terletak pada sisi $AB$ dan titik $E$ terletak pada ruas garis $CD$. Diketahui panjang $AC = BC = BE$ dan $\\angle BAC = 48^\\circ$.</p>" +
                SVG_NO_21 +
                "<p>Berapakah besar $\\angle ACD$?</p>" +
                "<p>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) $\\angle BED = 108^\\circ$.</li>" +
                  "<li>(2) $\\angle CBE = 36^\\circ$.</li>" +
                "</ol>",
              options: [
                { id: "OPT_A", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
                { id: "OPT_B", html: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
                { id: "OPT_C", html: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
                { id: "OPT_D", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
                { id: "OPT_E", html: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Modal awal:</strong> karena $AC = BC$, $\\triangle ABC$ sama kaki $\\implies \\angle ABC = 48^\\circ$, sehingga <span class="text-red-600 font-bold">$\\angle ACB = 180^\\circ - 96^\\circ = 84^\\circ$</span>.</li>' +
                  '<li>Perhatikan $\\triangle BCE$: karena $BC = BE$, $\\triangle BCE$ juga sama kaki ($\\angle BCE = \\angle BEC$). Target kita adalah <span class="text-red-600 font-bold">$\\angle ACD = 84^\\circ - \\angle BCE$</span>.</li>' +
                  '<li><strong>Uji (1) SAJA:</strong> $C$-$E$-$D$ segaris $\\implies \\angle BEC = 180^\\circ - 108^\\circ = 72^\\circ \\implies \\angle BCE = 72^\\circ \\implies \\angle ACD = 84^\\circ - 72^\\circ = 12^\\circ$ (<span class="text-red-600 font-bold">CUKUP</span>).</li>' +
                  '<li><strong>Uji (2) SAJA:</strong> $\\angle BCE = \\frac{180^\\circ - 36^\\circ}{2} = 72^\\circ \\implies \\angle ACD = 84^\\circ - 72^\\circ = 12^\\circ$ (<span class="text-red-600 font-bold">CUKUP</span>). Jawaban: <span class="text-red-600 font-bold">Opsi D</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 22 -> W2-PK-L4-04 (Bervarian A & B + INLINE SVG — ISIAN_ANGKA)
        {
          item_id: "W2-PK-L4-04",
          level: 4,
          topik: "Geometri & Pengukuran",
          subtopik: "Kesebangunan Garis Sejajar Bertingkat",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 90,
          shuffle: false,
          passage_id: "",
          source_label: "TO-1 Prosus Inten (PK No. 10)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Perhatikan gambar berikut! Ruas garis $PQ$, $TU$, dan $SR$ saling sejajar, dengan garis $QS$ dan $PR$ berpotongan di antara $PQ$ dan $TU$ (titik $T$ pada ruas $QS$ dan titik $U$ pada ruas $PR$).</p>" +
                SVG_NO_22 +
                "<p>Jika $SR = 72$, $TU = 16$, dan titik $T$ tepat berada di tengah-tengah ruas $SQ$, maka panjang $PQ$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("40"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Misalkan titik potong $PR$ dan $QS$ adalah $X$, dengan $XT = a$, $TS = b$, dan $XQ = c$.</li>" +
                  '<li>Dari kesebangunan $\\triangle XTU \\sim \\triangle XSR$: <span class="text-red-600 font-bold">$\\frac{a}{a + b} = \\frac{TU}{SR} = \\frac{16}{72} = \\frac{2}{9} \\implies 9a = 2a + 2b \\implies b = \\frac{7}{2}a$</span>.</li>' +
                  "<li>Karena $T$ tengah-tengah $SQ$, maka $TS = TQ \\implies b = a + c \\implies c = b - a = \\frac{7}{2}a - a = \\frac{5}{2}a$.</li>" +
                  '<li>Dari $\\triangle XPQ \\sim \\triangle XTU$: $PQ = \\frac{c}{a} \\times TU = \\frac{5}{2} \\times 16 =$ <span class="text-red-600 font-bold">$40$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Perhatikan gambar berikut! Ruas garis $PQ$, $TU$, dan $SR$ saling sejajar, dengan garis $QS$ dan $PR$ berpotongan di antara $PQ$ dan $TU$ (titik $T$ pada ruas $QS$ dan titik $U$ pada ruas $PR$).</p>" +
                SVG_NO_22 +
                "<p>Jika $SR = 60$, $TU = 15$, dan titik $T$ tepat berada di tengah-tengah ruas $SQ$, maka panjang $PQ$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("30"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Misalkan titik potong $PR$ dan $QS$ adalah $X$, dengan $XT = a$, $TS = b$, dan $XQ = c$.</li>" +
                  '<li>Dari kesebangunan $\\triangle XTU \\sim \\triangle XSR$: <span class="text-red-600 font-bold">$\\frac{a}{a + b} = \\frac{TU}{SR} = \\frac{15}{60} = \\frac{1}{4} \\implies 4a = a + b \\implies b = 3a$</span>.</li>' +
                  "<li>Karena $T$ tengah-tengah $SQ$, maka $TS = TQ \\implies b = a + c \\implies c = b - a = 3a - a = 2a$.</li>" +
                  '<li>Dari $\\triangle XPQ \\sim \\triangle XTU$: $PQ = \\frac{c}{a} \\times TU = 2 \\times 15 =$ <span class="text-red-600 font-bold">$30$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 23 -> W2-PK-L4-05 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W2-PK-L4-05",
          level: 4,
          topik: "Bilangan",
          subtopik: "Deret Pecahan Teleskopik",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 85,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PK No. 6)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jika jumlah deret pecahan berikut dinyatakan dalam bentuk pecahan paling sederhana $\\dfrac{a}{b}$ (dengan $\\text{FPB}(a, b) = 1$):</p>" +
                '<p class="text-center py-1">$\\dfrac{1}{1 \\cdot 3} + \\dfrac{1}{3 \\cdot 5} + \\dfrac{1}{5 \\cdot 7} + \\cdots + \\dfrac{1}{19 \\cdot 21} = \\dfrac{a}{b},$</p>' +
                "<p>maka nilai dari $a + b$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("31"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pecah setiap suku dengan rumus sakti: <span class="text-red-600 font-bold">$\\frac{1}{n(n + 2)} = \\frac{1}{2}\\left(\\frac{1}{n} - \\frac{1}{n + 2}\\right)$</span>.</li>' +
                  "<li>Keluarkan $\\frac{1}{2}$: $\\frac{1}{2}\\left[\\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\cdots + \\left(\\frac{1}{19} - \\frac{1}{21}\\right)\\right]$.</li>" +
                  '<li>Semua suku tengah saling meniadakan, tersisa <span class="text-red-600 font-bold">$\\frac{1}{2}\\left(1 - \\frac{1}{21}\\right) = \\frac{1}{2} \\times \\frac{20}{21} = \\frac{10}{21}$</span>.</li>' +
                  '<li>Karena $\\text{FPB}(10, 21) = 1$, maka $a + b = 10 + 21 =$ <span class="text-red-600 font-bold">$31$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jika jumlah deret pecahan berikut dinyatakan dalam bentuk pecahan paling sederhana $\\dfrac{a}{b}$ (dengan $\\text{FPB}(a, b) = 1$):</p>" +
                '<p class="text-center py-1">$\\dfrac{1}{1 \\cdot 3} + \\dfrac{1}{3 \\cdot 5} + \\dfrac{1}{5 \\cdot 7} + \\cdots + \\dfrac{1}{23 \\cdot 25} = \\dfrac{a}{b},$</p>' +
                "<p>maka nilai dari $a + b$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("37"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pecah setiap suku dengan rumus sakti: <span class="text-red-600 font-bold">$\\frac{1}{n(n + 2)} = \\frac{1}{2}\\left(\\frac{1}{n} - \\frac{1}{n + 2}\\right)$</span>.</li>' +
                  "<li>Keluarkan $\\frac{1}{2}$: $\\frac{1}{2}\\left[\\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\cdots + \\left(\\frac{1}{23} - \\frac{1}{25}\\right)\\right]$.</li>" +
                  '<li>Semua suku tengah saling meniadakan, tersisa <span class="text-red-600 font-bold">$\\frac{1}{2}\\left(1 - \\frac{1}{25}\\right) = \\frac{1}{2} \\times \\frac{24}{25} = \\frac{12}{25}$</span>.</li>' +
                  '<li>Karena $\\text{FPB}(12, 25) = 1$, maka $a + b = 12 + 25 =$ <span class="text-red-600 font-bold">$37$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 24 -> W2-PK-L4-06 (Non-Varian — PGK_TABEL 4 Baris)
        {
          item_id: "W2-PK-L4-06",
          level: 4,
          topik: "Aljabar & Himpunan",
          subtopik: "Evaluasi Batas Himpunan",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 95,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan dari TO-1 Prosus Inten (PK No. 14-16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Dalam sebuah survei terhadap $100$ siswa (semesta $S$), himpunan $A$ beranggotakan $55$ siswa dan himpunan $B$ beranggotakan $45$ siswa, dengan banyak irisan $n(A \\cap B) = x$.</p>" +
                "<p>Tentukan apakah setiap pernyataan berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                { id: "R1", html: "Nilai minimum yang mungkin untuk $x$ adalah $0$." },
                { id: "R2", html: "Nilai maksimum yang mungkin untuk $x$ adalah $45$." },
                { id: "R3", html: "Banyak maksimum siswa yang tidak termasuk $A$ maupun $B$, yakni $n((A \\cup B)^c)$, adalah $55$." },
                { id: "R4", html: "Jika $n(A - B) = 35$, maka $n(B - A) = 25$." }
              ],
              ansB64: _e("1B-2B-3S-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> $n(A \\cup B) = 55 + 45 - x \\le 100 \\implies 100 - x \\le 100 \\implies x \\ge 0$.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Benar</span>):</strong> Irisan tidak bisa melebihi himpunan yang lebih kecil, jadi $x_{\\max} = \\min(55, 45) = 45$.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Salah</span>):</strong> $n((A \\cup B)^c) = 100 - (100 - x) = x$, sehingga nilai maksimumnya <span class="text-red-600 font-bold">$45$</span>, bukan $55$!</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Jika $n(A - B) = 35$, maka $x = 55 - 35 = 20 \\implies n(B - A) = 45 - 20 = 25$.</li>' +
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
        // No. 25 -> W2-PK-L5-01 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W2-PK-L5-01",
          level: 5,
          topik: "Bilangan",
          subtopik: "Perkalian Teleskopik Selisih Kuadrat",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 95,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PK No. 6)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Jika hasil perkalian berikut dinyatakan dalam bentuk pecahan paling sederhana $\\dfrac{a}{b}$ (dengan $\\text{FPB}(a, b) = 1$):</p>" +
                '<p class="text-center py-1">$\\left(1 - \\dfrac{1}{2^2}\\right)\\left(1 - \\dfrac{1}{3^2}\\right)\\left(1 - \\dfrac{1}{4^2}\\right) \\cdots \\left(1 - \\dfrac{1}{20^2}\\right) = \\dfrac{a}{b},$</p>' +
                "<p>maka nilai dari $a + b$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("61"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Faktorkan setiap kurung dengan selisih kuadrat: <span class="text-red-600 font-bold">$1 - \\frac{1}{k^2} = \\frac{(k - 1)(k + 1)}{k \\cdot k} = \\frac{k - 1}{k} \\cdot \\frac{k + 1}{k}$</span>.</li>' +
                  "<li>Pisahkan jadi dua rantai teleskopik: $\\left(\\frac{1}{2} \\cdot \\frac{2}{3} \\cdots \\frac{19}{20}\\right) \\times \\left(\\frac{3}{2} \\cdot \\frac{4}{3} \\cdots \\frac{21}{20}\\right)$.</li>" +
                  '<li>Coret kedua rantai: hasilnya <span class="text-red-600 font-bold">$\\frac{1}{20} \\times \\frac{21}{2} = \\frac{21}{40}$</span>.</li>' +
                  '<li>Karena $\\text{FPB}(21, 40) = 1$, maka $a + b = 21 + 40 =$ <span class="text-red-600 font-bold">$61$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Jika hasil perkalian berikut dinyatakan dalam bentuk pecahan paling sederhana $\\dfrac{a}{b}$ (dengan $\\text{FPB}(a, b) = 1$):</p>" +
                '<p class="text-center py-1">$\\left(1 - \\dfrac{1}{2^2}\\right)\\left(1 - \\dfrac{1}{3^2}\\right)\\left(1 - \\dfrac{1}{4^2}\\right) \\cdots \\left(1 - \\dfrac{1}{25^2}\\right) = \\dfrac{a}{b},$</p>' +
                "<p>maka nilai dari $a + b$ adalah ... <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("38"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Faktorkan setiap kurung dengan selisih kuadrat: <span class="text-red-600 font-bold">$1 - \\frac{1}{k^2} = \\frac{(k - 1)(k + 1)}{k \\cdot k} = \\frac{k - 1}{k} \\cdot \\frac{k + 1}{k}$</span>.</li>' +
                  "<li>Pisahkan jadi dua rantai teleskopik: $\\left(\\frac{1}{2} \\cdot \\frac{2}{3} \\cdots \\frac{24}{25}\\right) \\times \\left(\\frac{3}{2} \\cdot \\frac{4}{3} \\cdots \\frac{26}{25}\\right)$.</li>" +
                  '<li>Coret kedua rantai: hasilnya <span class="text-red-600 font-bold">$\\frac{1}{25} \\times \\frac{26}{2} = \\frac{13}{25}$</span>.</li>' +
                  '<li>Karena $\\text{FPB}(13, 25) = 1$, maka $a + b = 13 + 25 =$ <span class="text-red-600 font-bold">$38$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 26 -> W2-PK-L5-02 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W2-PK-L5-02",
          level: 5,
          topik: "Aljabar & Himpunan",
          subtopik: "Optimasi Minimum Tiga Himpunan",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 90,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PK No. 15)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Dari $100$ peserta pelatihan teknologi data, diketahui sebanyak $85$ orang menguasai Python, $80$ orang menguasai SQL, dan $75$ orang menguasai Excel. Berapakah jumlah minimum peserta yang pasti menguasai ketiga keahlian tersebut sekaligus? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("40"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai <span class="text-red-600 font-bold">trik balik ke komplemen (yang TIDAK menguasai)</span>: tidak Python $= 15$, tidak SQL $= 20$, tidak Excel $= 25$.</li>' +
                  '<li>Agar yang menguasai ketiganya seminimal mungkin, buat semua kelompok "tidak menguasai" itu saling terpisah (tidak ada orang yang bolong di dua keahlian).</li>' +
                  "<li>Maksimal orang yang bolong minimal $1$ keahlian $= 15 + 20 + 25 = 60$ orang.</li>" +
                  '<li>Maka minimum yang menguasai ketiganya $= 100 - 60 =$ <span class="text-red-600 font-bold">$40$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Dari $100$ peserta pelatihan teknologi data, diketahui sebanyak $90$ orang menguasai Python, $85$ orang menguasai SQL, dan $70$ orang menguasai Excel. Berapakah jumlah minimum peserta yang pasti menguasai ketiga keahlian tersebut sekaligus? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("45"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pakai <span class="text-red-600 font-bold">trik balik ke komplemen (yang TIDAK menguasai)</span>: tidak Python $= 10$, tidak SQL $= 15$, tidak Excel $= 30$.</li>' +
                  '<li>Agar yang menguasai ketiganya seminimal mungkin, buat semua kelompok "tidak menguasai" itu saling terpisah (tidak ada orang yang bolong di dua keahlian).</li>' +
                  "<li>Maksimal orang yang bolong minimal $1$ keahlian $= 10 + 15 + 30 = 55$ orang.</li>" +
                  '<li>Maka minimum yang menguasai ketiganya $= 100 - 55 =$ <span class="text-red-600 font-bold">$45$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 27 -> W2-PK-L5-03 (Bervarian A & B)
        {
          item_id: "W2-PK-L5-03",
          level: 5,
          topik: "Geometri & Pengukuran",
          subtopik: "Titik Potong & Luas Daerah Koordinat",
          format: "PG_5",
          t_min: 10,
          t_soft: 95,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PK No. 2-4)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Pada bidang koordinat Kartesius, diketahui titik $A(0, 0)$, $D(4, 0)$, $B(8, 0)$, $E(0, 16)$, dan $C(8, 8)$ sehingga $\\triangle ABE$ sebangun dengan $\\triangle BDC$ (siku-siku di $A$ dan $B$). Jika titik $P$ merupakan titik potong antara ruas garis $BE$ dan ruas garis $CD$, berapakah luas $\\triangle PBD$?</p>",
              options: [
                { id: "OPT_A", html: "$4$" },
                { id: "OPT_B", html: "$6$" },
                { id: "OPT_C", html: "$8$" },
                { id: "OPT_D", html: "$12$" },
                { id: "OPT_E", html: "$16$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Susun persamaan garis $BE$ melalui $(0, 16)$ dan $(8, 0)$: gradien $-2$, jadi $y = 16 - 2x$.</li>" +
                  "<li>Susun persamaan garis $CD$ melalui $(4, 0)$ dan $(8, 8)$: gradien $m = \\frac{8 - 0}{8 - 4} = 2$, jadi $y = 2(x - 4) = 2x - 8$.</li>" +
                  '<li>Cari titik potong $P$: $16 - 2x = 2x - 8 \\implies 4x = 24 \\implies x_P = 6$, sehingga <span class="text-red-600 font-bold">tingginya $y_P = 16 - 12 = 4$</span>.</li>' +
                  '<li>Alas $BD = 8 - 4 = 4 \\implies$ Luas $\\triangle PBD = \\frac{1}{2} \\times 4 \\times 4 =$ <span class="text-red-600 font-bold">$8$</span>.</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Pada bidang koordinat Kartesius, diketahui titik $A(0, 0)$, $D(6, 0)$, $B(12, 0)$, $E(0, 24)$, dan $C(12, 12)$ sehingga $\\triangle ABE$ sebangun dengan $\\triangle BDC$ (siku-siku di $A$ dan $B$). Jika titik $P$ merupakan titik potong antara ruas garis $BE$ dan ruas garis $CD$, berapakah luas $\\triangle PBD$?</p>",
              options: [
                { id: "OPT_A", html: "$9$" },
                { id: "OPT_B", html: "$12$" },
                { id: "OPT_C", html: "$18$" },
                { id: "OPT_D", html: "$24$" },
                { id: "OPT_E", html: "$36$" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Susun persamaan garis $BE$ melalui $(0, 24)$ dan $(12, 0)$: gradien $-2$, jadi $y = 24 - 2x$.</li>" +
                  "<li>Susun persamaan garis $CD$ melalui $(6, 0)$ dan $(12, 12)$: gradien $m = \\frac{12 - 0}{12 - 6} = 2$, jadi $y = 2(x - 6) = 2x - 12$.</li>" +
                  '<li>Cari titik potong $P$: $24 - 2x = 2x - 12 \\implies 4x = 36 \\implies x_P = 9$, sehingga <span class="text-red-600 font-bold">tingginya $y_P = 24 - 18 = 6$</span>.</li>' +
                  '<li>Alas $BD = 12 - 6 = 6 \\implies$ Luas $\\triangle PBD = \\frac{1}{2} \\times 6 \\times 6 =$ <span class="text-red-600 font-bold">$18$</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 28 -> W2-PK-L5-04 (Bervarian A & B — ISIAN_ANGKA)
        {
          item_id: "W2-PK-L5-04",
          level: 5,
          topik: "Geometri & Pengukuran",
          subtopik: "Pemotongan Persegi Rasio Luas",
          format: "ISIAN_ANGKA",
          t_min: 10,
          t_soft: 90,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PK No. 1)",
          has_variants: true,
          variants: {
            A: {
              promptHtml:
                "<p>Sebuah persegi $ABCD$ memiliki panjang sisi $6\\text{ cm}$. Dua ruas garis sejajar sama panjang $w$ (masing-masing membentuk sudut $45^\\circ$ di pojok $B$ dan pojok $D$) memotong persegi tersebut sehingga daerah segi enam di bagian tengah memiliki luas tepat $50\\%$ dari luas persegi $ABCD$. Berapakah panjang ruas garis $w$ (dalam cm)? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("6"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Luas persegi $= 6^2 = 36\\text{ cm}^2$. Karena daerah tengah $= 50\\%$ ($18\\text{ cm}^2$), maka gabungan dua segitiga pojok kongruen $= 18\\text{ cm}^2 \\implies$ <span class="text-red-600 font-bold">luas 1 segitiga pojok $= 9\\text{ cm}^2$</span>.</li>' +
                  "<li>Segitiga pojok siku-siku sama kaki: $\\frac{1}{2}a^2 = 9 \\implies a^2 = 18 \\implies a = 3\\sqrt{2}$.</li>" +
                  '<li>Maka $w = a\\sqrt{2} = 3\\sqrt{2} \\cdot \\sqrt{2} =$ <span class="text-red-600 font-bold">$6$</span> (menariknya, untuk porsi tengah $50\\%$, panjang $w$ selalu sama dengan sisi persegi!).</li>' +
                "</ol>"
              )
            },
            B: {
              promptHtml:
                "<p>Sebuah persegi $ABCD$ memiliki panjang sisi $10\\text{ cm}$. Dua ruas garis sejajar sama panjang $w$ (masing-masing membentuk sudut $45^\\circ$ di pojok $B$ dan pojok $D$) memotong persegi tersebut sehingga daerah segi enam di bagian tengah memiliki luas tepat $50\\%$ dari luas persegi $ABCD$. Berapakah panjang ruas garis $w$ (dalam cm)? <em>(Ketik hanya angka bulat tanpa satuan)</em></p>",
              inputPlaceholder: "Ketik bilangan bulat...",
              ansB64: _e("10"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Luas persegi $= 10^2 = 100\\text{ cm}^2$. Karena daerah tengah $= 50\\%$ ($50\\text{ cm}^2$), maka gabungan dua segitiga pojok kongruen $= 50\\text{ cm}^2 \\implies$ <span class="text-red-600 font-bold">luas 1 segitiga pojok $= 25\\text{ cm}^2$</span>.</li>' +
                  "<li>Segitiga pojok siku-siku sama kaki: $\\frac{1}{2}a^2 = 25 \\implies a^2 = 50 \\implies a = 5\\sqrt{2}$.</li>" +
                  '<li>Maka $w = a\\sqrt{2} = 5\\sqrt{2} \\cdot \\sqrt{2} =$ <span class="text-red-600 font-bold">$10$</span> (menariknya, untuk porsi tengah $50\\%$, panjang $w$ selalu sama dengan sisi persegi!).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 29 -> W2-PK-L5-05 (Non-Varian — Kecukupan Data, shuffle: false)
        {
          item_id: "W2-PK-L5-05",
          level: 5,
          topik: "Geometri & Pengukuran",
          subtopik: "Kecukupan Data Segiempat Tali Busur",
          format: "PG_5",
          t_min: 10,
          t_soft: 95,
          shuffle: false,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PK No. 8 & No. 19)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Titik $P, Q, R$, dan $S$ terletak berurutan pada keliling sebuah lingkaran berpusat di titik $O$ sehingga membentuk segiempat tali busur $PQRS$. Berapakah besar sudut keliling $\\angle PSR$?</p>" +
                "<p>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.</p>" +
                '<ol class="list-none pl-2 space-y-1 my-2">' +
                  "<li>(1) Besar $\\angle PQR = 110^\\circ$ dan besar sudut pusat minor $\\angle QOR = 100^\\circ$.</li>" +
                  "<li>(2) Besar sudut pusat minor $\\angle POR = 140^\\circ$ dan menghadap busur $PR$ yang memuat titik $Q$.</li>" +
                "</ol>",
              options: [
                { id: "OPT_A", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup." },
                { id: "OPT_B", html: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup." },
                { id: "OPT_C", html: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
                { id: "OPT_D", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup." },
                { id: "OPT_E", html: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Uji (1) SAJA:</strong> Ingat sifat segiempat tali busur: <span class="text-red-600 font-bold">jumlah sudut yang berhadapan selalu $180^\\circ$</span> ($\\angle PQR + \\angle PSR = 180^\\circ$). Maka $\\angle PSR = 180^\\circ - 110^\\circ = 70^\\circ$ (<span class="text-red-600 font-bold">CUKUP</span>; info $\\angle QOR$ hanya pengecoh!).</li>' +
                  '<li><strong>Uji (2) SAJA:</strong> Karena sudut pusat minor $\\angle POR = 140^\\circ$ menghadap busur $PQR$, maka sudut keliling $\\angle PSR$ menghadap busur yang persis sama $\\implies \\angle PSR = \\frac{1}{2} \\times 140^\\circ = 70^\\circ$ (<span class="text-red-600 font-bold">CUKUP</span>).</li>' +
                  '<li>Masing-masing pernyataan cukup secara terpisah $\\rightarrow$ <span class="text-red-600 font-bold">Opsi D</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 30 -> W2-PK-L5-06 (Non-Varian — PGK_TABEL 4 Baris)
        {
          item_id: "W2-PK-L5-06",
          level: 5,
          topik: "Geometri & Pengukuran",
          subtopik: "Evaluasi Kesebangunan & Rasio Luas",
          format: "PGK_TABEL",
          t_min: 12,
          t_soft: 100,
          shuffle: true,
          passage_id: "",
          source_label: "Pengembangan HOTS dari TO-1 Prosus Inten (PK No. 2-4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Pada bidang koordinat Kartesius diketahui titik $A(0, 0)$, $B(6, 0)$, dan $C(6, 8)$. Titik $P$ terletak pada ruas garis $AB$ dengan panjang $AP = 2$. Garis yang melalui $P$ dan tegak lurus terhadap $AB$ memotong ruas garis $AC$ di titik $Q$.</p>" +
                "<p>Tentukan apakah setiap pernyataan berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
              colLabels: ["Benar", "Salah"],
              colCodes: ["B", "S"],
              rows: [
                { id: "R1", html: "$\\triangle APQ$ sebangun dengan $\\triangle ABC$." },
                { id: "R2", html: "Panjang ruas garis $PQ$ sama dengan $\\dfrac{8}{3}$." },
                { id: "R3", html: "Perbandingan luas $\\triangle APQ$ terhadap luas $\\triangle ABC$ adalah $1 : 3$." },
                { id: "R4", html: "Luas trapesium $PBCQ$ sama dengan $\\dfrac{64}{3}$." }
              ],
              ansB64: _e("1B-2B-3S-4B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> $PQ \\parallel BC$ (keduanya tegak lurus $AB$) dan $\\angle A$ berimpit $\\implies \\triangle APQ \\sim \\triangle ABC$ dengan rasio sisi $k = \\frac{AP}{AB} = \\frac{2}{6} = \\frac{1}{3}$.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Benar</span>):</strong> $PQ = \\frac{1}{3} \\times BC = \\frac{1}{3} \\times 8 = \\frac{8}{3}$.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Salah</span>):</strong> Hati-hati jebakan klasik! Rasio luas adalah kuadrat rasio sisi: <span class="text-red-600 font-bold">$\\left(\\frac{1}{3}\\right)^2 = 1 : 9$</span>, bukan $1 : 3$!</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Benar</span>):</strong> Luas $\\triangle ABC = \\frac{1}{2}(6)(8) = 24$. Luas $PBCQ = \\frac{8}{9} \\times 24 = \\frac{64}{3}$.</li>' +
                "</ol>"
              )
            }
          }
        }
      ]
    }
  };
})();
// END_OF_QUESTIONS_W2_PK_VERIFIED