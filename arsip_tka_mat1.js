(function () {
  "use strict";
  function _e(s) {
    return btoa(unescape(encodeURIComponent(s)));
  }

  window.ARSIP_BANK = window.ARSIP_BANK || {};

  var data = {
    kode_arsip: "TKA MAT1",
    title: "TKA Matematika — Bilangan Real & Eksponen (TKA MAT1)",
    periode: "27 Juli-2 Agustus 2026",
    items: [
      {
        no: 1,
        topik: "Bilangan Real",
        subtopik: "Operasi Campuran Bilangan Berpangkat",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Hasil perhitungan dari operasi campuran bilangan bulat berpangkat $3^4 \\times 2^3 - 5^2 \\times 6$ adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$478$" },
          { id: "OPT_B", label: "B", html: "$488$" },
          { id: "OPT_C", label: "C", html: "$498$" },
          { id: "OPT_D", label: "D", html: "$508$" },
          { id: "OPT_E", label: "E", html: "$518$" }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Opsi C (498)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Hitung nilai pangkatnya dulu: $3^4 = 81$, $2^3 = 8$, dan $5^2 = 25$.</li>" +
          "<li>Kerjakan perkalian sebelum pengurangan: $(81 \\times 8) - (25 \\times 6) = 648 - 150 =$ <span class='text-red-600 font-bold'>$498$</span> (Opsi C).</li>" +
          "</ol>"
        )
      },
      {
        no: 2,
        topik: "Bilangan Real",
        subtopik: "Sifat Dasar Operasi Bilangan Real",
        format: "PGK_TABEL",
        passageHtml: "",
        promptHtml:
          "<p>Perhatikan tiga pernyataan mengenai sifat-sifat dasar operasi pada himpunan bilangan real $\\mathbb{R}$ berikut! Tentukan kebenarannya (<strong>Benar</strong> / <strong>Salah</strong>).</p>",
        rows: [
          { id: "R1", html: "Sifat distributif perkalian terhadap penjumlahan berlaku untuk setiap bilangan real $a, b, c$, yaitu $a(b + c) = ab + ac$." },
          { id: "R2", html: "Operasi pengurangan pada himpunan bilangan real bersifat komutatif, yaitu $a - b = b - a$ untuk semua $a, b \\in \\mathbb{R}$." },
          { id: "R3", html: "Unsur identitas terhadap operasi perkalian pada himpunan bilangan real adalah $1$." }
        ],
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        ansB64: _e("1B-2S-3B"),
        correctLabel: "1-Benar, 2-Salah, 3-Benar",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li><strong>Baris 1 (Benar):</strong> Hukum distributif $a(b+c) = ab + ac$ berlaku umum di $\\mathbb{R}$.</li>" +
          "<li><strong>Baris 2 (Salah):</strong> Pengurangan <span class='text-red-600 font-bold'>tidak komutatif</span> (contoh: $5 - 3 = 2 \\neq 3 - 5 = -2$).</li>" +
          "<li><strong>Baris 3 (Benar):</strong> Setiap $a \\times 1 = a$, jadi identitas perkalian adalah <span class='text-red-600 font-bold'>$1$</span>.</li>" +
          "</ol>"
        )
      },
      {
        no: 3,
        topik: "Eksponen",
        subtopik: "Operasi Pangkat Pecahan",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Nilai dari penjumlahan dan pengurangan bilangan berpangkat pecahan $27^{\\frac{2}{3}} + 16^{\\frac{3}{4}} - 32^{\\frac{3}{5}}$ adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$7$" },
          { id: "OPT_B", label: "B", html: "$8$" },
          { id: "OPT_C", label: "C", html: "$9$" },
          { id: "OPT_D", label: "D", html: "$10$" },
          { id: "OPT_E", label: "E", html: "$11$" }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Opsi C (9)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Ubah tiap basis menjadi bilangan berpangkat agar penyebut pangkatnya bisa dicoret:</li>" +
          "<li>$27^{2/3} = (3^3)^{2/3} = 3^2 =$ <span class='text-red-600 font-bold'>$9$</span>; $16^{3/4} = (2^4)^{3/4} = 2^3 =$ <span class='text-red-600 font-bold'>$8$</span>; $32^{3/5} = (2^5)^{3/5} = 2^3 =$ <span class='text-red-600 font-bold'>$8$</span>.</li>" +
          "<li>Hitung hasilnya: $9 + 8 - 8 =$ <span class='text-red-600 font-bold'>$9$</span> (Opsi C).</li>" +
          "</ol>"
        )
      },
      {
        no: 4,
        topik: "Eksponen",
        subtopik: "Penyederhanaan Eksponen Variabel",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Bentuk sederhana dari ekspresi eksponen variabel $\\dfrac{2^{n+3} - 2^{n+1}}{2^{n+2} + 2^{n-1}}$ untuk setiap bilangan asli $n$ adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$\\frac{2}{3}$" },
          { id: "OPT_B", label: "B", html: "$\\frac{3}{4}$" },
          { id: "OPT_C", label: "C", html: "$\\frac{4}{3}$" },
          { id: "OPT_D", label: "D", html: "$\\frac{3}{2}$" },
          { id: "OPT_E", label: "E", html: "$2$" }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Opsi C (4/3)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Keluarkan faktor sama <span class='text-red-600 font-bold'>$2^n$</span> di pembilang &amp; penyebut lalu coret: $\\frac{2^n(2^3 - 2^1)}{2^n(2^2 + 2^{-1})} = \\frac{8 - 2}{4 + \\frac{1}{2}}$.</li>" +
          "<li>Sederhanakan: $\\frac{6}{\\frac{9}{2}} = 6 \\times \\frac{2}{9} = \\frac{12}{9} =$ <span class='text-red-600 font-bold'>$\\frac{4}{3}$</span> (Opsi C).</li>" +
          "</ol>"
        )
      },
      {
        no: 5,
        topik: "Eksponen",
        subtopik: "Evaluasi Pernyataan Pangkat Pecahan",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Diketahui dua bilangan berpangkat pecahan $a = 81^{\\frac{1}{2}}$ dan $b = 32^{\\frac{2}{5}}$. Di antara pernyataan-pernyataan berikut:</p>" +
          "<ol class='list-none pl-2 space-y-1 my-2 text-sm'>" +
          "<li>(1) Nilai dari $a + b = 13$.</li>" +
          "<li>(2) Nilai dari $a - b = 5$.</li>" +
          "<li>(3) Nilai dari $\\sqrt{\\frac{a}{b}} = \\frac{3}{2}$.</li>" +
          "<li>(4) Hasil kali $a \\cdot b = 32$.</li>" +
          "</ol>" +
          "<p>Pernyataan yang <strong>BENAR</strong> adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "(1), (2), dan (3) saja" },
          { id: "OPT_B", label: "B", html: "(1) dan (3) saja" },
          { id: "OPT_C", label: "C", html: "(2) dan (4) saja" },
          { id: "OPT_D", label: "D", html: "(4) saja" },
          { id: "OPT_E", label: "E", html: "Semua pernyataan benar" }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Opsi A ((1), (2), dan (3) saja)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cari nilai $a$ dan $b$ dulu: $a = \\sqrt{81} =$ <span class='text-red-600 font-bold'>$9$</span>, dan $b = (2^5)^{2/5} = 2^2 =$ <span class='text-red-600 font-bold'>$4$</span>.</li>" +
          "<li>Cek keempat pernyataan: (1) $9 + 4 = 13$ (Benar); (2) $9 - 4 = 5$ (Benar); (3) $\\sqrt{\\frac{9}{4}} = \\frac{3}{2}$ (Benar); (4) $9 \\times 4 = 36 \\neq 32$ (<span class='text-red-600 font-bold'>Salah</span>).</li>" +
          "<li>Jadi pernyataan yang benar adalah (1), (2), dan (3) saja (Opsi A).</li>" +
          "</ol>"
        )
      },
      {
        no: 6,
        topik: "Persamaan Eksponen",
        subtopik: "Persamaan Kuadrat Bentuk Pangkat Pecahan",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Diketahui suatu persamaan berpangkat pecahan sebagai berikut:</p>" +
          "<p class='my-2 text-center'>$x^{\\frac{4}{3}} - 10x^{\\frac{2}{3}} + 9 = 0$</p>" +
          "<p>Jumlah seluruh nilai akar real $x$ positif yang memenuhi persamaan tersebut adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$10$" },
          { id: "OPT_B", label: "B", html: "$19$" },
          { id: "OPT_C", label: "C", html: "$26$" },
          { id: "OPT_D", label: "D", html: "$28$" },
          { id: "OPT_E", label: "E", html: "$30$" }
        ],
        ansB64: _e("OPT_D"),
        correctLabel: "Opsi D (28)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Misalkan <span class='text-red-600 font-bold'>$u = x^{2/3}$</span>, sehingga persamaan berubah menjadi $u^2 - 10u + 9 = 0$.</li>" +
          "<li>Faktorkan: $(u - 1)(u - 9) = 0 \\Rightarrow u = 1$ atau $u = 9$.</li>" +
          "<li>Kembalikan ke $x$ positif:<br>• $x^{2/3} = 1 \\Rightarrow$ <span class='text-red-600 font-bold'>$x = 1$</span>.<br>• $x^{2/3} = 9 \\Rightarrow x^{1/3} = 3 \\Rightarrow$ <span class='text-red-600 font-bold'>$x = 3^3 = 27$</span>.</li>" +
          "<li>Jumlahkan seluruh akar positif: $1 + 27 =$ <span class='text-red-600 font-bold'>$28$</span> (Opsi D).</li>" +
          "</ol>"
        )
      },
      {
        no: 7,
        topik: "Aplikasi Eksponen",
        subtopik: "Peluruhan Eksponensial",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Dalam dunia medis, pembuangan sisa dosis obat dari tubuh pasien dinyatakan dengan fungsi peluruhan eksponensial $D(t) = D_0 \\cdot 8^{-\\frac{t}{6}}$, dengan $D(t)$ menyatakan sisa dosis ($\\text{mg}$) setelah $t$ jam dan $D_0$ adalah dosis awal. Jika seorang pasien menerima dosis awal sebesar $256\\text{ mg}$, maka sisa obat dalam tubuh pasien tersebut setelah $10$ jam adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$2\\text{ mg}$" },
          { id: "OPT_B", label: "B", html: "$4\\text{ mg}$" },
          { id: "OPT_C", label: "C", html: "$8\\text{ mg}$" },
          { id: "OPT_D", label: "D", html: "$16\\text{ mg}$" },
          { id: "OPT_E", label: "E", html: "$32\\text{ mg}$" }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Opsi C (8 mg)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Ubah semua angka ke <span class='text-red-600 font-bold'>basis $2$</span>: $D_0 = 256 = 2^8$ dan $8 = 2^3$.</li>" +
          "<li>Substitusi $t = 10$: $D(10) = 2^8 \\cdot (2^3)^{-10/6} = 2^8 \\cdot 2^{-5}$.</li>" +
          "<li>Gabungkan pangkatnya: $2^{8 - 5} = 2^3 =$ <span class='text-red-600 font-bold'>$8\\text{ mg}$</span> (Opsi C).</li>" +
          "</ol>"
        )
      },
      {
        no: 8,
        topik: "Eksponen",
        subtopik: "Perbandingan Bilangan Berpangkat Besar",
        format: "PGK_TABEL",
        passageHtml: "",
        promptHtml:
          "<p>Diketahui tiga bilangan berpangkat besar: $A = 2^{600}$, $B = 3^{400}$, dan $C = 6^{200}$.</p>" +
          "<p class='mt-2'>Tentukan kebenaran dari setiap pernyataan berikut (<strong>Benar</strong> / <strong>Salah</strong>)!</p>",
        rows: [
          { id: "R1", html: "Urutan nilai ketiga bilangan dari yang terbesar ke terkecil adalah $B > A > C$." },
          { id: "R2", html: "Hasil kali dari $A$ dan $C$ sama dengan $12^{400}$." },
          { id: "R3", html: "Rasio $\\dfrac{B}{A}$ dapat dinyatakan dalam bentuk desimal berpangkat $(1{,}125)^{200}$." }
        ],
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        ansB64: _e("1B-2S-3B"),
        correctLabel: "1-Benar, 2-Salah, 3-Benar",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Trik jitu: samakan semua ke <span class='text-red-600 font-bold'>pangkat $200$</span> $\\Rightarrow A = (2^3)^{200} = 8^{200}$, $B = (3^2)^{200} = 9^{200}$, dan $C = 6^{200}$.</li>" +
          "<li><strong>Baris 1 (Benar):</strong> Karena $9 > 8 > 6$, maka <span class='text-red-600 font-bold'>$B > A > C$</span>.</li>" +
          "<li><strong>Baris 2 (Salah):</strong> $A \\cdot C = 8^{200} \\cdot 6^{200} = 48^{200}$, sedangkan $12^{400} = 144^{200}$ (tidak sama).</li>" +
          "<li><strong>Baris 3 (Benar):</strong> $\\frac{B}{A} = \\left(\\frac{9}{8}\\right)^{200} =$ <span class='text-red-600 font-bold'>$(1{,}125)^{200}$</span>.</li>" +
          "</ol>"
        )
      },
      {
        no: 9,
        topik: "Eksponen & Aljabar",
        subtopik: "Manipulasi Akar Kuadrat",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Jika $a$ dan $b$ adalah dua bilangan real positif yang memenuhi $a^{\\frac{1}{2}} + b^{\\frac{1}{2}} = 5$ dan $a \\cdot b = 36$, maka nilai dari $a + b$ adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$11$" },
          { id: "OPT_B", label: "B", html: "$13$" },
          { id: "OPT_C", label: "C", html: "$15$" },
          { id: "OPT_D", label: "D", html: "$17$" },
          { id: "OPT_E", label: "E", html: "$19$" }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B (13)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Kuadratkan kedua ruas dari $\\sqrt{a} + \\sqrt{b} = 5$: <span class='text-red-600 font-bold'>$a + 2\\sqrt{ab} + b = 25$</span>.</li>" +
          "<li>Masukkan $ab = 36 \\Rightarrow \\sqrt{ab} = 6$, sehingga $a + b + 2(6) = 25$.</li>" +
          "<li>Didapat $a + b = 25 - 12 =$ <span class='text-red-600 font-bold'>$13$</span> (Opsi B).</li>" +
          "</ol>"
        )
      },
      {
        no: 10,
        topik: "Eksponen & Aljabar",
        subtopik: "Manipulasi Pangkat Negatif & Pecahan",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Diketahui $x$ dan $y$ adalah bilangan real positif yang memenuhi persamaan:</p>" +
          "<p class='my-2 text-center'>$\\dfrac{x^{\\frac{3}{2}}y^{-\\frac{1}{2}} - x^{-\\frac{1}{2}}y^{\\frac{3}{2}}}{x^{\\frac{1}{2}}y^{-\\frac{1}{2}} + x^{-\\frac{1}{2}}y^{\\frac{1}{2}}} = 10$</p>" +
          "<p>Jika nilai $x - y = k$, maka nilai $k$ adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$5$" },
          { id: "OPT_B", label: "B", html: "$8$" },
          { id: "OPT_C", label: "C", html: "$10$" },
          { id: "OPT_D", label: "D", html: "$12$" },
          { id: "OPT_E", label: "E", html: "$20$" }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Opsi C (10)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Trik cepat menghilangkan pangkat negatif: kalikan pembilang dan penyebut dengan <span class='text-red-600 font-bold'>$x^{1/2} y^{1/2}$</span>.</li>" +
          "<li>Pembilang menjadi $x^2 - y^2 = (x - y)(x + y)$, dan penyebut menjadi $x + y$.</li>" +
          "<li>Coret $(x + y)$: $\\frac{(x - y)(x + y)}{x + y} = x - y = 10 \\Rightarrow k =$ <span class='text-red-600 font-bold'>$10$</span> (Opsi C).</li>" +
          "</ol>"
        )
      }
    ]
  };

  window.ARSIP_BANK["TKA MAT1"] = data;
  window.ARSIP_BANK["TKAMAT1"] = data;
})();