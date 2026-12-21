(function () {
  "use strict";
  function _e(s) {
    return btoa(unescape(encodeURIComponent(s)));
  }

  window.ARSIP_BANK = window.ARSIP_BANK || {};

  var TEXT_1 =
    "<h4 class='font-bold text-slate-900 mb-2'>Text 1: Precision Agriculture and Sustainable Soil Management</h4>" +
    "<p class='mb-2'><strong>Paragraph 1:</strong> In response to rising global food insecurity and climate volatility, modern agrarian sectors are rapidly shifting toward precision agriculture. This integrated management strategy utilizes Geographic Information Systems (GIS), satellite telemetry, and real-time soil sensor networks to monitor crop health and field chemistry with extreme accuracy. By delivering fertilizers and micro-nutrients strictly where and when needed, precision agriculture reduces harmful nitrogen runoff into adjacent aquatic ecosystems by 28 percent compared to conventional blanket application methods. Furthermore, regional census data indicates that by 2024, approximately 45 percent of modern commercial farms had adopted at least one form of sensor-based field telemetry, resulting in higher crop yields and significant reductions in resource waste.</p>" +
    "<p><strong>Paragraph 2:</strong> Beyond immediate environmental conservation, precision farming enhances long-term land productivity. To guide capital deployment effectively, agricultural economists categorize its core hardware and software components into three operational tiers: Diagnostic Tools, Variable-Rate Application (VRA) Machinery, and Predictive Analytics Platforms. Diagnostic tools&mdash;such as soil chemistry probes and multispectral aerial drones&mdash;assess localized soil moisture and nitrogen deficit. VRA machinery subsequently executes targeted nutrient dosing, while predictive platforms analyze historical climate data and soil matrices to optimize planting and harvest schedules. Despite these benefits, adoption encounters friction. Smallholder farmers face high initial capital outlay, operational complexity, and potential issues regarding proprietary data lock-in by equipment manufacturers.</p>";

  var TEXT_2 =
    "<h4 class='font-bold text-slate-900 mb-2'>Text 2: Controlled-Environment Agriculture and Urban Resiliency</h4>" +
    "<p class='mb-2'><strong>Paragraph 1:</strong> To address urban land scarcity and severe weather disruptions, contemporary municipal agricultural initiatives increasingly rely on Controlled-Environment Agriculture (CEA), most notably indoor vertical farming. Utilizing multi-tiered hydroponic and aeroponic infrastructure under targeted LED lighting, vertical farms grow produce year-round without depending on arable land or favorable weather patterns. Because water recirculates continuously through closed-loop filtration systems, vertical farming consumes up to 95 percent less water than open-field cultivation. Additionally, integrated Internet of Things (IoT) sensors continuously monitor and refine ambient humidity, carbon dioxide levels, and liquid nutrient concentration to maximize biomass output.</p>" +
    "<p><strong>Paragraph 2:</strong> Nevertheless, environmental scientists emphasize that vertical farming cannot entirely replace open-field precision agriculture. High electricity consumption for artificial lighting and climate control remains a substantial economic and ecological burden unless powered by clean renewable energy grids. Consequently, agricultural strategists advocate for an integrated hybrid model: open-field precision agriculture for high-volume staple grain production, complemented by urban vertical farming for hyper-localized produce generation. Combining automated digital monitoring with deliberate land conservation creates a resilient food security framework for growing metropolitan populations.</p>";

  var BOTH_TEXTS =
    "<div class='space-y-4'>" +
    "<div class='p-3 rounded-lg bg-slate-50 border border-slate-200'>" + TEXT_1 + "</div>" +
    "<div class='p-3 rounded-lg bg-blue-50/40 border border-blue-200'>" + TEXT_2 + "</div>" +
    "</div>";

  var data = {
    kode_arsip: "TKA ENG1",
    title: "TKA Bahasa Inggris — Reading Comprehension (TKA ENG1)",
    periode: "3-9 Agustus 2026",
    items: [
      {
        no: 1,
        topik: "Identifying Explicit Information",
        subtopik: "Percentage of Nitrogen Runoff Reduction",
        format: "PG_5",
        passageHtml: TEXT_1,
        promptHtml:
          "<p>According to Paragraph 1 of Text 1, by what percentage does precision agriculture reduce nitrogen runoff into aquatic ecosystems compared to traditional application methods?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "15 percent" },
          { id: "OPT_B", label: "B", html: "28 percent" },
          { id: "OPT_C", label: "C", html: "45 percent" },
          { id: "OPT_D", label: "D", html: "65 percent" },
          { id: "OPT_E", label: "E", html: "95 percent" }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Option B (28 percent)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Scan kata kunci <span class='text-red-600 font-bold'>\"nitrogen runoff\"</span> di Paragraf 1 Text 1.</li>" +
          "<li>Teks langsung menyebutkan: <em>\"reduces harmful nitrogen runoff ... by <span class='text-red-600 font-bold'>28 percent</span>\"</em> (Opsi B).</li>" +
          "<li>Hati-hati pengecoh angka lain di teks: $45\\%$ adalah adopsi sensor, sedangkan $95\\%$ adalah penghematan air di Text 2.</li>" +
          "</ol>"
        )
      },
      {
        no: 2,
        topik: "Identifying Explicit Information",
        subtopik: "Numerical Entry (Farm Adoption Rate)",
        format: "ISIAN_ANGKA",
        passageHtml: TEXT_1,
        promptHtml:
          "<p>Based on Text 1, Paragraph 1, what percentage of modern commercial farms had adopted sensor-based field telemetry by the year 2024? <em>(Answer with digits only, without the % sign)</em></p>",
        inputPlaceholder: "Digits only (e.g. 50)...",
        ansB64: _e("45"),
        correctLabel: "45",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Scan tahun <span class='text-red-600 font-bold'>\"2024\"</span> pada kalimat terakhir Paragraf 1 Text 1.</li>" +
          "<li>Bukti teks: <em>\"by 2024, approximately <span class='text-red-600 font-bold'>45</span> percent of modern commercial farms had adopted...\"</em>. Jadi ketik angka <span class='text-red-600 font-bold'>45</span>.</li>" +
          "</ol>"
        )
      },
      {
        no: 3,
        topik: "Identifying Explicit Information",
        subtopik: "Water Savings in Vertical Farming",
        format: "PG_5",
        passageHtml: TEXT_2,
        promptHtml:
          "<p>According to Paragraph 1 of Text 2, what primary environmental efficiency does indoor vertical farming achieve regarding water consumption?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "It eliminates the need for liquid nutrient solutions." },
          { id: "OPT_B", label: "B", html: "It uses 28 percent less water than conventional outdoor farms." },
          { id: "OPT_C", label: "C", html: "It consumes up to 95 percent less water through closed-loop recycling." },
          { id: "OPT_D", label: "D", html: "It relies exclusively on natural rainfall collection systems." },
          { id: "OPT_E", label: "E", html: "It replaces water usage completely with synthetic bio-gels." }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Option C",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cari kata kunci <span class='text-red-600 font-bold'>\"water\"</span> di Paragraf 1 Text 2.</li>" +
          "<li>Bukti teks langsung: <em>\"consumes up to <span class='text-red-600 font-bold'>95 percent less water</span>\"</em> lewat sistem filtrasi sirkulasi tertutup (<em>closed-loop</em>) $\\rightarrow$ cocok persis dengan Opsi C.</li>" +
          "</ol>"
        )
      },
      {
        no: 4,
        topik: "Classifying Information",
        subtopik: "Operational Tiers of Precision Farming",
        format: "PGK_TABEL",
        passageHtml: TEXT_1,
        promptHtml:
          "<p>Categorize the operational tiers of precision farming described in Paragraph 2 of Text 1. Indicate whether each statement below is <strong>True</strong> or <strong>False</strong>!</p>",
        rows: [
          { id: "R1", html: "Diagnostic tools automatically execute targeted nutrient dosing directly into soil beds." },
          { id: "R2", html: "Variable-Rate Application (VRA) machinery analyzes historical climate data to plan harvest schedules." },
          { id: "R3", html: "Predictive analytics platforms synthesize historical climate and soil data to optimize crop scheduling." }
        ],
        colLabels: ["True", "False"],
        colCodes: ["T", "F"],
        ansB64: _e("1F-2F-3T"),
        correctLabel: "1-False, 2-False, 3-True",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Pilah tepat 3 fungsi di P2 Text 1: <span class='text-red-600 font-bold'>Diagnostic Tools</span> = ukur kelembapan/defisit; <span class='text-red-600 font-bold'>VRA Machinery</span> = beri dosis nutrisi; <span class='text-red-600 font-bold'>Predictive Platforms</span> = analisis data iklim untuk jadwal tanam/panen.</li>" +
          "<li><strong>Row 1 (False):</strong> Tertukar! Pemberian dosis itu tugas VRA, bukan Diagnostic Tools.</li>" +
          "<li><strong>Row 2 (False):</strong> Tertukar! Analisis iklim untuk jadwal itu tugas Predictive Platforms, bukan VRA.</li>" +
          "<li><strong>Row 3 (True):</strong> Tepat sesuai fungsi Predictive Analytics Platforms.</li>" +
          "</ol>"
        )
      },
      {
        no: 5,
        topik: "Classifying Information",
        subtopik: "Friction Points in Adoption",
        format: "PG_5",
        passageHtml: TEXT_1,
        promptHtml:
          "<p>Consider the following five items:</p>" +
          "<ol class='list-none pl-2 space-y-1 my-2 text-sm'>" +
          "<li>(1) High initial capital outlay for equipment</li>" +
          "<li>(2) Operational complexity of integrated digital systems</li>" +
          "<li>(3) Proprietary data lock-in by equipment vendors</li>" +
          "<li>(4) Complete unavailability of satellite and GIS telemetry</li>" +
          "<li>(5) Excessive electricity costs from artificial LED lighting</li>" +
          "</ol>" +
          "<p>Which of the items above are explicitly classified in <strong>Text 1</strong> as friction points or obstacles in adopting precision agriculture?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "(1), (2), and (3)" },
          { id: "OPT_B", label: "B", html: "(1) and (2) only" },
          { id: "OPT_C", label: "C", html: "(2), (3), and (5)" },
          { id: "OPT_D", label: "D", html: "(1), (3), and (4)" },
          { id: "OPT_E", label: "E", html: "(4) and (5) only" }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Option A ((1), (2), and (3))",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Lihat kalimat terakhir Paragraf 2 Text 1: hambatan petani kecil ada tiga, yakni <span class='text-red-600 font-bold'>high initial capital outlay (1)</span>, <span class='text-red-600 font-bold'>operational complexity (2)</span>, dan <span class='text-red-600 font-bold'>proprietary data lock-in (3)</span>.</li>" +
          "<li>Pernyataan (4) salah (GIS/satelit justru sudah dipakai), dan (5) adalah masalah <em>vertical farming</em> di Text 2, bukan Text 1. Jawaban: Opsi A.</li>" +
          "</ol>"
        )
      },
      {
        no: 6,
        topik: "Outlining",
        subtopik: "Structural Progression of Text 1",
        format: "PG_5",
        passageHtml: TEXT_1,
        promptHtml:
          "<p>Which outline best represents the structural progression of ideas in <strong>Text 1</strong>?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "I. Definition and adoption statistics of precision agriculture<br>II. Three operational tiers and friction points in technological adoption" },
          { id: "OPT_B", label: "B", html: "I. History of traditional blanket fertilizer application<br>II. Electrical grid requirements for metropolitan vertical farms" },
          { id: "OPT_C", label: "C", html: "I. Multispectral drone manufacturing costs<br>II. Software licenses and agricultural data privacy laws" },
          { id: "OPT_D", label: "D", html: "I. Global climate volatility and soil degradation<br>II. Water recirculation mechanics in hydroponic systems" },
          { id: "OPT_E", label: "E", html: "I. Crop yield statistics in smallholder farms<br>II. Environmental damages of closed-loop filtration systems" }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Option A",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cek topik utama tiap paragraf Text 1: <span class='text-red-600 font-bold'>P1</span> = definisi, manfaat, &amp; angka adopsi ($28\\%$, $45\\%$); <span class='text-red-600 font-bold'>P2</span> = $3$ tingkatan operasional + hambatan adopsi.</li>" +
          "<li>Opsi B, D, dan E melenceng ke topik <em>vertical farming</em> (Text 2). Jawaban paling akurat: Opsi A.</li>" +
          "</ol>"
        )
      },
      {
        no: 7,
        topik: "Outlining",
        subtopik: "Selecting Key Advantages for Sub-heading",
        format: "PGK_MULTI_2",
        passageHtml: TEXT_2,
        promptHtml:
          "<p>An agricultural consultant is building a structured outline summarizing <strong>Text 2</strong>. Which <strong>TWO</strong> choices belong under the sub-heading <em>\"Key Advantages of Controlled-Environment Agriculture\"</em>?</p>",
        options: [
          { id: "P1", label: "", html: "Utilizing multi-tiered hydroponic systems to grow crops without arable land." },
          { id: "P2", label: "", html: "Consuming up to 95 percent less water through closed-loop filtration." },
          { id: "P3", label: "", html: "Facing financial friction due to proprietary vendor software lock-in." },
          { id: "P4", label: "", html: "Experiencing reduced crop yields caused by erratic outdoor weather patterns." },
          { id: "P5", label: "", html: "Incurring heavy electricity costs from continuous artificial illumination." }
        ],
        ansB64: _e("P1+P2"),
        correctLabel: "Choices 1 and 2",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Yang diminta adalah <span class='text-red-600 font-bold'>keunggulan (Key Advantages)</span> dari CEA di Paragraf 1 Text 2.</li>" +
          "<li>Dua keunggulan eksplisitnya adalah <span class='text-red-600 font-bold'>tumbuh tanpa butuh lahan subur (1)</span> dan <span class='text-red-600 font-bold'>hemat air hingga $95\\%$ (2)</span>.</li>" +
          "<li>Pilihan 3, 4, dan 5 semuanya berupa hambatan/kelemahan (bukan keunggulan).</li>" +
          "</ol>"
        )
      },
      {
        no: 8,
        topik: "Summarizing",
        subtopik: "Comprehensive Summary of Text 1",
        format: "PG_5",
        passageHtml: TEXT_1,
        promptHtml:
          "<p>Which of the following statements provides the most accurate and comprehensive summary of <strong>Text 1</strong>?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Precision agriculture uses data telemetry and specialized machinery to reduce resource waste and boost productivity, though adoption requires navigating financial and operational tiers." },
          { id: "OPT_B", label: "B", html: "Smallholder farmers avoid precision agriculture entirely because multispectral drones increase nitrogen runoff into local aquatic ecosystems." },
          { id: "OPT_C", label: "C", html: "Diagnostic tools are the only viable component of precision farming because variable-rate machinery has proven inefficient for commercial farms." },
          { id: "OPT_D", label: "D", html: "Precision agriculture focuses exclusively on satellite telemetry to eliminate the high operational costs associated with smallholder soil probes." },
          { id: "OPT_E", label: "E", html: "Commercial farms allocated 45 percent of their budgets to satellite telemetry to eliminate the need for agricultural economists and software vendors." }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Option A",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Ringkasan utuh harus merangkum <span class='text-red-600 font-bold'>P1 (manfaat efisiensi &amp; produktivitas)</span> sekaligus <span class='text-red-600 font-bold'>P2 (tingkatan operasional &amp; tantangan biaya)</span>.</li>" +
          "<li>Opsi B–E semuanya memelintir fakta atau memakai kata ekstrem (<em>only, exclusively, entirely</em>). Jawaban tepat: Opsi A.</li>" +
          "</ol>"
        )
      },
      {
        no: 9,
        topik: "Synthesizing",
        subtopik: "Cross-Text Synthesis (Text 1 & Text 2)",
        format: "PG_5",
        passageHtml: BOTH_TEXTS,
        promptHtml:
          "<p>Consider the following five synthesis statements about <strong>Text 1 and Text 2</strong>:</p>" +
          "<ol class='list-none pl-2 space-y-1 my-2 text-sm'>" +
          "<li>(1) Modern technology and data monitoring play critical roles in optimizing agricultural resource efficiency.</li>" +
          "<li>(2) Both precision farming and vertical farming aim to mitigate environmental degradation and resource inefficiency.</li>" +
          "<li>(3) A comprehensive food security strategy benefits from combining open-field efficiency with indoor urban farming.</li>" +
          "<li>(4) Indoor vertical farming is completely ineffective compared to open-field precision farming under all conditions.</li>" +
          "<li>(5) High electrical energy demand is the principal friction point preventing adoption of outdoor sensor telemetry.</li>" +
          "</ol>" +
          "<p>Which statements are supported by <strong>BOTH texts / their synthesis</strong>?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "(1), (2), and (3)" },
          { id: "OPT_B", label: "B", html: "(1) and (2) only" },
          { id: "OPT_C", label: "C", html: "(2) and (3) only" },
          { id: "OPT_D", label: "D", html: "(1), (3), and (4)" },
          { id: "OPT_E", label: "E", html: "(4) and (5) only" }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Option A ((1), (2), and (3))",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li><strong>(1) &amp; (2) Benar:</strong> Kedua teks menekankan pemantauan sensor/digital (GIS, IoT) untuk menghemat sumber daya &amp; menekan kerusakan lingkungan.</li>" +
          "<li><strong>(3) Benar:</strong> P2 Text 2 eksplisit mengusulkan <span class='text-red-600 font-bold'>integrated hybrid model</span> yang menggabungkan keduanya.</li>" +
          "<li><strong>(4) &amp; (5) Salah:</strong> Vertical farming tetap efektif untuk sayuran kota, dan biaya listrik tinggi adalah masalah vertical farming (bukan sensor lapangan terbuka). Jawaban: Opsi A.</li>" +
          "</ol>"
        )
      },
      {
        no: 10,
        topik: "Synthesizing",
        subtopik: "Conceptual Relationship Between Two Texts",
        format: "PG_5",
        passageHtml: BOTH_TEXTS,
        promptHtml:
          "<p>How does <strong>Text 2</strong> build upon the concepts introduced in <strong>Text 1</strong> to present a holistic vision for future food security?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Text 2 refutes Text 1 by proving that open-field agriculture is completely obsolete in modern economies." },
          { id: "OPT_B", label: "B", html: "Text 2 introduces controlled indoor farming as a complementary model to open-field precision agriculture, advocating for an integrated hybrid food strategy." },
          { id: "OPT_C", label: "C", html: "Text 2 claims that nitrogen runoff from precision farming is less harmful than the electricity costs of vertical farming." },
          { id: "OPT_D", label: "D", html: "Text 2 proves that satellite telemetry is superior to IoT sensors for monitoring indoor atmospheric conditions." },
          { id: "OPT_E", label: "E", html: "Text 2 isolates urban farming as an independent practice that should never interact with open-field staple crop production." }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Option B",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Lihat kalimat penutup Text 2: <em>vertical farming</em> tidak menggantikan pertanian presisi terbuka, melainkan <span class='text-red-600 font-bold'>saling melengkapi (complementary)</span> dalam <span class='text-red-600 font-bold'>integrated hybrid model</span>.</li>" +
          "<li>Opsi A (<em>refutes</em>) dan Opsi E (<em>isolates</em>) bertolak belakang dengan gagasan hibrida tersebut. Jawaban tepat: Opsi B.</li>" +
          "</ol>"
        )
      }
    ]
  };

  window.ARSIP_BANK["TKA ENG1"] = data;
  window.ARSIP_BANK["TKAENG1"] = data;
})();