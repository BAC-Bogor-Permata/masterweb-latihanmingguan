(function () {
  "use strict";

  /**
   * Helper encoder Base64 UTF-8 aman untuk teks Bahasa Inggris, Bahasa Indonesia,
   * serta simbol matematika. Mencegah error dekode Base64 pada decodeUtf8Base64().
   */
  function _e(s) {
    return btoa(unescape(encodeURIComponent(String(s))));
  }

  window.LATIHAN_PASSAGES = window.LATIHAN_PASSAGES || {};
  window.LATIHAN_BANK = window.LATIHAN_BANK || {};

  /* ==========================================================================
     10 TEKS BACAAN BERJENJANG (CEFR A2–C1) — TAMPIL PERSISTEN VIA passage_id
  ========================================================================== */

  // Passage L1-A (112 Words, CEFR A2–B1 | Applies to No. 1–3)
  window.LATIHAN_PASSAGES["W5-LBE-L1-A"] = {
    title: "Passage L1-A • Saving Water at Home (CEFR A2–B1)",
    html:
      "<p>Clean freshwater is essential for drinking, cooking, and growing food, yet many cities around the world are starting to experience water shortages. As urban populations grow, households and factories need more water every year, while irregular rainfall makes rivers and reservoirs less reliable.</p>" +
      "<p>Simple habits at home can make a big difference. Fixing a dripping tap can save hundreds of liters of water each month. On farms, using modern drip irrigation delivers water directly to plant roots instead of spraying it into the hot air, where much of it evaporates. Protecting clean water requires both smart tools and <strong>responsible</strong> daily habits from every community.</p>"
  };

  // Passage L1-B (114 Words, CEFR A2–B1 | Applies to No. 4–6)
  window.LATIHAN_PASSAGES["W5-LBE-L1-B"] = {
    title: "Passage L1-B • Fear of Needles & Alternatives (CEFR A2–B1)",
    html:
      "<p>Many children and even some adults feel nervous when they have to get a medical shot. For people with a strong fear of needles, visiting a clinic for vaccines or daily medication can be very stressful, causing some of them to delay important treatments.</p>" +
      "<p>To help these patients, medical researchers have developed needle-free alternatives. For instance, certain flu vaccines and emergency allergy medicines can now be given as a gentle nasal spray instead of an injection. Although these new options do not replace traditional needles for every illness, they make healthcare much less frightening and encourage patients to get timely medical care.</p>"
  };

  // Passage L2-A — Paired Texts (TO-5 Prosus Inten: Global Water Crisis & Technology | Applies to No. 7–9)
  var WATER_PAIRED_HTML =
    '<div class="space-y-4">' +
      '<div class="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-2">' +
        '<div class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[11px] font-extrabold uppercase tracking-wider">Text A</div>' +
        '<p class="text-slate-800 leading-relaxed">Water is essential for people, agriculture, industry, and ecosystems, but many regions are facing increasing water shortages. Population growth, urbanization, agriculture, and climate change are putting pressure on limited freshwater supplies. Agriculture uses a large amount of freshwater, especially in areas that depend on irrigation. Rising temperatures can increase the amount of water crops need, while changing rainfall patterns make water supplies less predictable. Cities also face problems when growing populations increase water demand. Excessive groundwater use can lower water levels and, in coastal areas, allow seawater to enter freshwater supplies. Solving the water crisis requires more than finding new water sources. Governments and communities need to reduce unnecessary consumption, improve water efficiency, protect freshwater ecosystems, and use appropriate technologies to increase access to clean water.</p>' +
      "</div>" +
      '<div class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2">' +
        '<div class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold uppercase tracking-wider">Text B</div>' +
        '<p class="text-slate-800 leading-relaxed">Technology can help address some of the challenges of the global water crisis. Desalination can turn seawater into freshwater, while wastewater treatment can make used water available for reuse. In agriculture, soil-moisture sensors and automated irrigation systems can help farmers use only the water their crops need. Cities can also use sensors to detect leaks in water-distribution systems and reduce the loss of treated water. However, these technologies require energy, money, infrastructure, and technical knowledge. Desalination may also produce waste that can harm marine ecosystems if it is not managed properly. Therefore, technology alone cannot solve the water crisis. It needs to be combined with responsible water use, effective policies, and fair access to resources.</p>' +
      "</div>" +
    "</div>";

  window.LATIHAN_PASSAGES["W5-LBE-L2-A"] = {
    title: "Passage L2-A • Paired Texts: Global Water Crisis & Technology (CEFR B1)",
    html: WATER_PAIRED_HTML
  };

  // Passage L2-B — Cloze Passage (TO-5 Prosus Inten: AI Business Transformation by 2030 | Applies to No. 10–12)
  window.LATIHAN_PASSAGES["W5-LBE-L2-B"] = {
    title: "Passage L2-B • Cloze Passage: AI Business Transformation by 2030",
    html:
      '<p>Artificial intelligence (AI) is expected to transform the global business landscape by 2030, with 86% of employers anticipating significant changes resulting from AI and information-processing technologies. However, widespread AI adoption remains challenging, <strong class="px-1.5 py-0.5 rounded bg-blue-100 text-blue-900">(10) _____</strong> 50% of executives identify a lack of relevant skills as a major barrier. A lack of managerial vision (43%) and the high costs of AI products and services (29%) further complicate the transition. To address these challenges, 77% of surveyed employers will have finalized their existing workforce development strategies by the end of 2030 to help employees work more effectively alongside AI.</p>' +
      '<p>In addition, 69% of employers plan to recruit individuals with skills in designing and improving AI tools. These strategies are essential because employees need continuous professional <strong class="px-1.5 py-0.5 rounded bg-blue-100 text-blue-900">(11) _____</strong> to adapt to changing occupational demands. Nevertheless, workforce transformation may also lead to job displacement, as some employees may be displaced when AI is capable of replicating their tasks. Therefore, organizations must overcome these <strong class="px-1.5 py-0.5 rounded bg-blue-100 text-blue-900">(12) _____</strong> while balancing technological innovation with the need to prepare workers for the changing labor market.</p>'
  };

  // Passage L3-A (TO-5 Prosus Inten — Needle-Free Medicines | Applies to No. 13–15)
  window.LATIHAN_PASSAGES["W5-LBE-L3-A"] = {
    title: "Passage L3-A • Needle-Free Medicines (TO-5 Prosus Inten)",
    html:
      "<p>For decades, treating a life-threatening allergic reaction outside a hospital meant reaching for an epinephrine auto-injector. Now, some patients can reach for a nasal spray instead. This new option, along with other injection-free medicines that have recently become available, could be especially <strong>consequential</strong> for people who fear needles. Nearly all young children and many teens and adults recoil at getting a shot&mdash;with some so paralyzed that they avoid needed treatments and vaccines. Needle-free options are currently available for certain forms of epinephrine, insulin, flu vaccine, and GLP-1 drugs, while ongoing research may yield even more ways to deliver medicine.</p>" +
      "<p>However, making a medicine needle-free is more complicated than simply repackaging an injectable drug. Some medicines have long been given as shots because they must enter the bloodstream quickly or would be destroyed during digestion. To address these challenges, technological advances are now allowing certain drugs to be sprayed into the nose, inhaled into the lungs, or swallowed as pills. Each route presents a different challenge. For example, to make the nasal spray possible, scientists had to overcome the tightly sealed membranes lining the nose, which slow the absorption of water-soluble molecules such as epinephrine.</p>" +
      "<p>Despite these challenges, clinical studies show that the nasal spray yields epinephrine levels comparable to those of the injected version. Subsequent research has found that it effectively halts allergic reactions during food challenges in doctors' offices in both the U.S. and Japan. Moreover, reducing the number of shots is not the only advantage that alternative delivery systems may offer. Inhaled insulin, for example, can start working faster than injected mealtime insulin. In May, the U.S. Food and Drug Administration approved inhaled insulin for children ages six and older with type 1 or insulin-requiring type 2 diabetes, following its authorization for adults 12 years earlier.</p>" +
      "<p>Nevertheless, needle-free does not mean sensation-free. A jet injection, for example, feels like a snapping rubber band, while nasal sprays can irritate the throat. Nor will these methods replace shots for every drug or every patient. Even so, for anyone who gets weak-kneed at the sight of a needle, the growing array of alternatives could make the difference between delaying treatment and receiving it promptly.</p>"
  };

  // Passage L3-B — Paired Texts (TO-5 Prosus Inten: Global Water Crisis Critique | Applies to No. 16–18)
  window.LATIHAN_PASSAGES["W5-LBE-L3-B"] = {
    title: "Passage L3-B • Paired Texts: Water Crisis Critique (TO-5 Prosus Inten)",
    html: WATER_PAIRED_HTML
  };

  // Passage L4-A (TO-5 Prosus Inten — Needle-Free Delivery: Technical Barriers & Realities | Applies to No. 19–21)
  window.LATIHAN_PASSAGES["W5-LBE-L4-A"] = {
    title: "Passage L4-A • Needle-Free Delivery: Barriers & Realities (CEFR B2)",
    html:
      "<p>For decades, treating a life-threatening allergic reaction outside a hospital meant reaching for an epinephrine auto-injector. Now, some patients can reach for a nasal spray instead. This new option, along with other injection-free medicines that have recently become available, could be especially consequential for people who fear needles. Needle-free options are currently available for certain forms of epinephrine, insulin, flu vaccine, and GLP-1 drugs, while ongoing research may yield even more ways to deliver medicine.</p>" +
      "<p>However, making a medicine needle-free is more complicated than simply repackaging an injectable drug. Some medicines have long been given as shots because they must enter the bloodstream quickly or would be destroyed during digestion. To address these challenges, technological advances are now allowing certain drugs to be sprayed into the nose, inhaled into the lungs, or swallowed as pills. Each route presents a different challenge. For example, to make the nasal spray possible, scientists had to overcome the tightly sealed membranes lining the nose, which slow the absorption of water-soluble molecules such as epinephrine.</p>" +
      "<p>Despite these challenges, clinical studies show that the nasal spray yields epinephrine levels comparable to those of the injected version. Subsequent research has found that it effectively halts allergic reactions during food challenges in doctors' offices in both the U.S. and Japan. Moreover, inhaled insulin can start working faster than injected mealtime insulin.</p>" +
      "<p>Nevertheless, <strong>needle-free does not mean sensation-free</strong>. A jet injection, for example, feels like a snapping rubber band, while nasal sprays can irritate the throat. Nor will these methods replace shots for every drug or every patient. Even so, for anyone who gets weak-kneed at the sight of a needle, the growing array of alternatives could make the difference between delaying treatment and receiving it promptly.</p>"
  };

  // Passage L4-B — Text + Infographic Table (TO-5 Prosus Inten: AI & Global Labor Market | Applies to No. 22–24)
  window.LATIHAN_PASSAGES["W5-LBE-L4-B"] = {
    title: "Passage L4-B • AI & Global Labor Market + WEF Infographic Table (CEFR B2)",
    html:
      "<p>The accelerating integration of artificial intelligence (AI), data analytics, and automated systems is transforming the global labor market, altering not only the types of jobs available but also the competencies required to perform them. According to the World Economic Forum's <em>Future of Jobs Report 2023</em>, employment demand for AI and Machine Learning Specialists is projected to increase by 40%, while data-related occupations may expand by approximately 30&ndash;35%. Similar upward trends are anticipated for Information Security Analysts and Agricultural Equipment Operators, suggesting that technological advancement is generating opportunities across both highly specialized digital sectors and technology-assisted traditional industries.</p>" +
      "<p>Nevertheless, these developments should not be interpreted as evidence that technological progress will benefit all workers equally. Employment among Assembly and Factory Workers is projected to decline by 5%, whereas education-related employment is expected to grow by approximately 10%. Such disparities reflect the uneven extent to which occupations can complement, rather than be replaced by, emerging technologies. Moreover, percentage growth alone cannot establish which occupation will generate the greatest absolute number of jobs, since that outcome depends partly on its initial employment base. Consequently, policymakers and workers must distinguish between projected growth rates and actual employment opportunities when designing strategies for workforce adaptation.</p>" +
      '<div class="overflow-x-auto my-3">' +
        '<table class="w-full text-xs sm:text-sm border border-slate-300 border-collapse rounded-lg overflow-hidden">' +
          '<thead>' +
            '<tr class="bg-slate-100 text-slate-800">' +
              '<th class="border border-slate-300 px-3 py-2 text-left font-bold">Occupation / Job Family</th>' +
              '<th class="border border-slate-300 px-3 py-2 text-center font-bold">Projected Change</th>' +
              '<th class="border border-slate-300 px-3 py-2 text-center font-bold">Trend</th>' +
            "</tr>" +
          "</thead>" +
          "<tbody>" +
            '<tr class="bg-white">' +
              '<td class="border border-slate-300 px-3 py-2 font-medium text-slate-800">AI &amp; Machine Learning Specialists</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center font-bold text-emerald-700">+40%</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center"><span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">Growth</span></td>' +
            "</tr>" +
            '<tr class="bg-slate-50">' +
              '<td class="border border-slate-300 px-3 py-2 font-medium text-slate-800">Data-related occupations</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center font-bold text-emerald-700">+30&ndash;35%</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center"><span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">Growth</span></td>' +
            "</tr>" +
            '<tr class="bg-white">' +
              '<td class="border border-slate-300 px-3 py-2 font-medium text-slate-800">Information Security Analysts</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center font-bold text-emerald-700">+31%</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center"><span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">Growth</span></td>' +
            "</tr>" +
            '<tr class="bg-slate-50">' +
              '<td class="border border-slate-300 px-3 py-2 font-medium text-slate-800">Agricultural Equipment Operators</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center font-bold text-emerald-700">+30%</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center"><span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">Growth</span></td>' +
            "</tr>" +
            '<tr class="bg-white">' +
              '<td class="border border-slate-300 px-3 py-2 font-medium text-slate-800">Education jobs</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center font-bold text-emerald-700">+10%</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center"><span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">Growth</span></td>' +
            "</tr>" +
            '<tr class="bg-red-50/40">' +
              '<td class="border border-slate-300 px-3 py-2 font-medium text-slate-800">Assembly and Factory Workers</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center font-bold text-red-700">&minus;5%</td>' +
              '<td class="border border-slate-300 px-3 py-2 text-center"><span class="px-2 py-0.5 rounded-full bg-red-100 text-red-800 text-[11px] font-bold">Decline</span></td>' +
            "</tr>" +
          "</tbody>" +
        "</table>" +
      "</div>"
  };

  // Passage L5-A (TO-5 Prosus Inten — Critical Analysis of AI Labor Market Projections | Applies to No. 25–27)
  window.LATIHAN_PASSAGES["W5-LBE-L5-A"] = {
    title: "Passage L5-A • Critical Analysis of AI Labor Market Projections (CEFR B2–C1)",
    html:
      "<p>According to the World Economic Forum's <em>Future of Jobs Report 2023</em>, employment demand for AI and Machine Learning Specialists is projected to increase by 40%, Information Security Analysts by 31%, Agricultural Equipment Operators by 30%, and education-related jobs by approximately 10%, while Assembly and Factory Workers are projected to decline by 5%.</p>" +
      "<p>Nevertheless, these developments should not be interpreted as evidence that technological progress will benefit all workers equally. Disparities reflect the uneven extent to which occupations can complement, rather than be replaced by, emerging technologies. Moreover, percentage growth alone cannot establish which occupation will generate the greatest absolute number of jobs, since that outcome depends partly on its initial employment base. Consequently, policymakers and workers must distinguish between projected growth rates and actual employment opportunities when designing strategies for workforce adaptation.</p>"
  };

  // Passage L5-B — Executive Brief Cloze + Online Discussion Thread (TO-5 Prosus Inten | Applies to No. 28–30)
  window.LATIHAN_PASSAGES["W5-LBE-L5-B"] = {
    title: "Passage L5-B • Executive Brief Cloze & Online Discussion Thread (CEFR B2–C1)",
    html:
      '<div class="space-y-4">' +
        '<div class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2">' +
          '<div class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold uppercase tracking-wider">Executive Brief</div>' +
          '<p class="text-slate-800 text-sm leading-relaxed">Artificial intelligence is expected to transform 86% of global businesses by 2030, yet 50% of executives cite skill shortages and 29% cite high costs as barriers. To address these challenges, 77% of surveyed employers <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-900">(28) _____</strong> their existing workforce development strategies by the end of 2030. Nevertheless, workforce transformation may also lead to job displacement, as some employees <strong class="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-900">(29) _____</strong> when AI is capable of replicating their tasks.</p>' +
        "</div>" +
        '<div class="space-y-3">' +
          '<p class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Online Discussion Thread</p>' +
          '<div class="rounded-xl border-2 border-blue-300 bg-blue-50/60 p-4 space-y-1.5">' +
            '<div class="flex items-center gap-2">' +
              '<span class="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">CL</span>' +
              "<div>" +
                '<p class="text-xs font-extrabold text-blue-950 leading-tight">Clara <span class="font-semibold text-blue-700">(HR Director)</span></p>' +
                '<span class="inline-block text-[10px] font-bold uppercase tracking-wider text-blue-600">Original Post (Topic Starter)</span>' +
              "</div>" +
            "</div>" +
            '<p class="text-slate-800 text-sm leading-relaxed pt-1">&ldquo;Companies shouldn\'t just fire staff when automation arrives; investing early in modular reskilling lets experienced employees pivot into AI-assisted roles.&rdquo;</p>' +
          "</div>" +
          '<div class="pl-2 sm:pl-4 border-l-2 border-slate-200 space-y-2.5">' +
            '<div class="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1">' +
              '<p class="text-xs font-extrabold text-slate-900">Bram</p>' +
              '<p class="text-slate-700 text-sm leading-relaxed">&ldquo;Honestly, retraining older workers is too slow and expensive. Firms should simply replace them with fresh AI graduates.&rdquo;</p>' +
            "</div>" +
            '<div class="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1">' +
              '<p class="text-xs font-extrabold text-slate-900">Dr. Amina</p>' +
              '<p class="text-slate-700 text-sm leading-relaxed">&ldquo;Clara is right. Pairing domain expertise from current staff with targeted AI training solves both the 50% skill-shortage barrier and displacement risks.&rdquo;</p>' +
            "</div>" +
            '<div class="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1">' +
              '<p class="text-xs font-extrabold text-slate-900">Leo</p>' +
              '<p class="text-slate-700 text-sm leading-relaxed">&ldquo;Our office coffee machine broke yesterday right before our quarterly meeting, which ruined everyone\'s morning focus.&rdquo;</p>' +
            "</div>" +
            '<div class="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1">' +
              '<p class="text-xs font-extrabold text-slate-900">Riku</p>' +
              '<p class="text-slate-700 text-sm leading-relaxed">&ldquo;Structured upskilling subsidies jointly funded by employers and governments are essential so workers can complement AI rather than be pushed out by it.&rdquo;</p>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>"
  };

  /* ==========================================================================
     BANK SOAL W5_LBE — 30 BUTIR LENGKAP (6 SOAL x 5 LEVEL)
  ========================================================================== */
  window.LATIHAN_BANK["W5_LBE"] = {
    week_id: "W5",
    subtes: "LBE",
    subtes_name: "Literasi Bahasa Inggris",
    levels: {
      /* ======================================================================
         LEVEL 1 — FONDASI CEFR A2–B1 (No. 1 s.d. No. 6)
      ====================================================================== */
      1: [
        // No. 1 -> W5-LBE-L1-01
        {
          item_id: "W5-LBE-L1-01",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Main Idea",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W5-LBE-L1-A",
          source_label: "Pengembangan dari TO-5 Prosus Inten (LBE Text A & B)",
          has_variants: false,
          variants: {
            A: {
              promptHtml: "<p>What is the main idea of the passage?</p>",
              options: [
                { id: "OPT_A", html: "Factories use more water than farms in every city." },
                { id: "OPT_B", html: "Water shortages are growing, and saving water requires both smart tools and responsible habits." },
                { id: "OPT_C", html: "Drip irrigation can only be used inside city apartments." },
                { id: "OPT_D", html: "Irregular rainfall has completely solved urban water shortages." },
                { id: "OPT_E", html: "Fixing dripping taps is the only way to protect rivers and reservoirs." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Gabungkan inti P1 (<span class="text-red-600 font-bold">kekurangan air bersih meningkat</span>) dan P2 (<span class="text-red-600 font-bold">memerlukan alat cerdas &amp; kebiasaan bijak sehari-hari</span>).</li>' +
                  '<li>Singkirkan opsi ekstrem (&ldquo;only&rdquo;, &ldquo;every&rdquo;, &ldquo;completely&rdquo;). Jawaban paling menyeluruh adalah <span class="text-red-600 font-bold">Water shortages are growing, and saving water requires both smart tools and responsible habits</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 2 -> W5-LBE-L1-02
        {
          item_id: "W5-LBE-L1-02",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Explicit Detail",
          format: "PG_5",
          t_min: 10,
          t_soft: 45,
          shuffle: true,
          passage_id: "W5-LBE-L1-A",
          source_label: "Pengembangan dari TO-5 Prosus Inten (LBE Text B)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>According to paragraph 2, why is modern drip irrigation more efficient than spraying water into the hot air?</p>",
              options: [
                { id: "OPT_A", html: "It turns seawater directly into drinking water." },
                { id: "OPT_B", html: "It delivers water straight to plant roots so less water is lost to evaporation." },
                { id: "OPT_C", html: "It completely removes the need for rainfall across the country." },
                { id: "OPT_D", html: "It stops factories from using water during dry seasons." },
                { id: "OPT_E", html: "It cleans muddy river water automatically." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari frasa kunci &ldquo;drip irrigation&rdquo; di kalimat ketiga P2: <span class="text-red-600 font-bold">&ldquo;delivers water directly to plant roots instead of spraying it into the hot air, where much of it evaporates.&rdquo;</span></li>' +
                  '<li>Parafrasa yang persis tepat adalah <span class="text-red-600 font-bold">It delivers water straight to plant roots so less water is lost to evaporation</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 3 -> W5-LBE-L1-03
        {
          item_id: "W5-LBE-L1-03",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Vocabulary in Context",
          format: "PG_5",
          t_min: 10,
          t_soft: 45,
          shuffle: true,
          passage_id: "W5-LBE-L1-A",
          source_label: "Pengembangan dari TO-5 Prosus Inten (LBE No. 5)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>The word <strong>&ldquo;responsible&rdquo;</strong> in the last sentence of paragraph 2 is closest in meaning to ...</p>',
              options: [
                { id: "OPT_A", html: "careless" },
                { id: "OPT_B", html: "expensive" },
                { id: "OPT_C", html: "wise and mindful" },
                { id: "OPT_D", html: "sudden" },
                { id: "OPT_E", html: "temporary" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Dalam konteks menjaga air bersih, <em>responsible daily habits</em> bermakna kebiasaan sehari-hari yang bijak dan bertanggung jawab (<span class="text-red-600 font-bold">wise and mindful</span>).</li>' +
                  "<li>Kata <em>careless</em> (ceroboh) justru lawan katanya.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 4 -> W5-LBE-L1-04
        {
          item_id: "W5-LBE-L1-04",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Explicit Detail",
          format: "PG_5",
          t_min: 10,
          t_soft: 45,
          shuffle: true,
          passage_id: "W5-LBE-L1-B",
          source_label: "Pengembangan dari TO-5 Prosus Inten (LBE Passage 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>According to paragraph 1, what negative effect can a strong fear of needles cause?</p>",
              options: [
                { id: "OPT_A", html: "Patients stop using nasal sprays permanently." },
                { id: "OPT_B", html: "Some patients delay necessary medical treatments." },
                { id: "OPT_C", html: "Doctors refuse to give vaccines to young children." },
                { id: "OPT_D", html: "Clinics run out of traditional injections quickly." },
                { id: "OPT_E", html: "Allergy medicines become less effective in hospitals." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek kalimat kedua P1: ketakutan kuat pada jarum membuat kunjungan klinik penuh tekanan, <span class="text-red-600 font-bold">&ldquo;causing some of them to delay important treatments&rdquo;</span>.</li>' +
                  '<li>Jawaban yang langsung cocok adalah <span class="text-red-600 font-bold">Some patients delay necessary medical treatments</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 5 -> W5-LBE-L1-05
        {
          item_id: "W5-LBE-L1-05",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Explicit Detail & Example",
          format: "PG_5",
          t_min: 10,
          t_soft: 45,
          shuffle: true,
          passage_id: "W5-LBE-L1-B",
          source_label: "Pengembangan dari TO-5 Prosus Inten (LBE Passage 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Which example of a needle-free medicine delivery method is explicitly mentioned in paragraph 2?</p>",
              options: [
                { id: "OPT_A", html: "A gentle nasal spray" },
                { id: "OPT_B", html: "A skin patch for broken bones" },
                { id: "OPT_C", html: "Herbal tea for allergies" },
                { id: "OPT_D", html: "Vitamin drops for eyes" },
                { id: "OPT_E", html: "Hot steam therapy" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pindai kata &ldquo;For instance&rdquo; di paragraf 2: vaksin flu dan obat alergi darurat kini bisa diberikan sebagai <span class="text-red-600 font-bold">a gentle nasal spray</span> (semprot hidung lembut).</li>' +
                  '<li>Jadi jawabannya adalah <span class="text-red-600 font-bold">A gentle nasal spray</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 6 -> W5-LBE-L1-06
        {
          item_id: "W5-LBE-L1-06",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Author's Balanced View",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W5-LBE-L1-B",
          source_label: "Pengembangan dari TO-5 Prosus Inten (LBE No. 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>What does the last sentence of the passage state about needle-free options?</p>",
              options: [
                { id: "OPT_A", html: "They have completely replaced needles for every disease in the world." },
                { id: "OPT_B", html: "They are too frightening for most children to use." },
                { id: "OPT_C", html: "They do not replace needles for every illness, yet they help more patients receive care on time." },
                { id: "OPT_D", html: "They are available only for adults who work in hospitals." },
                { id: "OPT_E", html: "They should be banned because traditional shots are faster." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lihat klausa bertingkat di kalimat terakhir: <span class="text-red-600 font-bold">&ldquo;Although these new options do not replace traditional needles for every illness, they... encourage patients to get timely medical care.&rdquo;</span></li>' +
                  '<li>Parafrasa yang persis tepat adalah <span class="text-red-600 font-bold">They do not replace needles for every illness, yet they help more patients receive care on time</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 2 — PENGUATAN CEFR B1: PAIRED TEXTS & CLOZE DASAR (No. 7 s.d. No. 12)
      ====================================================================== */
      2: [
        // No. 7 -> W5-LBE-L2-01
        {
          item_id: "W5-LBE-L2-01",
          level: 2,
          topik: "Reading Comprehension",
          subtopik: "Applying Solutions Across Paired Texts",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W5-LBE-L2-A",
          source_label: "TO-5 Prosus Inten (LBE No. 7)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Which technology from <strong>Text B</strong> would best address the agricultural problem described in <strong>Text A</strong>?</p>",
              options: [
                { id: "OPT_A", html: "Desalination plants, because they can provide freshwater from seawater." },
                { id: "OPT_B", html: "Wastewater treatment, because it can make used water available for reuse." },
                { id: "OPT_C", html: "Soil-moisture sensors and automated irrigation, because they can reduce unnecessary water use by crops." },
                { id: "OPT_D", html: "Leak-detection sensors, because they can identify damaged pipes in cities." },
                { id: "OPT_E", html: "Marine-waste management, because it can protect ecosystems from concentrated saltwater." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Masalah pertanian di Text A: pertanian menyedot sangat banyak air tawar terutama lewat irigasi.</li>" +
                  '<li>Cek solusi khusus pertanian di Text B: <span class="text-red-600 font-bold">&ldquo;In agriculture, soil-moisture sensors and automated irrigation systems can help farmers use only the water their crops need.&rdquo;</span></li>' +
                  '<li>Jawaban yang persis cocok adalah <span class="text-red-600 font-bold">Soil-moisture sensors and automated irrigation, because they can reduce unnecessary water use by crops</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 8 -> W5-LBE-L2-02
        {
          item_id: "W5-LBE-L2-02",
          level: 2,
          topik: "Reading Comprehension",
          subtopik: "Synthesis Recommendation",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W5-LBE-L2-A",
          source_label: "TO-5 Prosus Inten (LBE No. 8)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>A region is experiencing water shortages because of climate change and increasing agricultural demand. Based on both texts, which approach would most likely be the most effective?</p>",
              options: [
                { id: "OPT_A", html: "Rely only on desalination to provide more freshwater." },
                { id: "OPT_B", html: "Increase groundwater use to support agricultural production." },
                { id: "OPT_C", html: "Combine water-efficient technology with responsible water management." },
                { id: "OPT_D", html: "Focus mainly on building new water sources." },
                { id: "OPT_E", html: "Depend on increased rainfall to restore freshwater supplies." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kedua teks menekankan kesimpulan akhir yang sama: Text A menyebut <em>reduce consumption + improve efficiency + appropriate technologies</em>; Text B menutup dengan <span class="text-red-600 font-bold">&ldquo;combined with responsible water use, effective policies&rdquo;</span>.</li>' +
                  '<li>Mengandalkan desalinasi saja (&ldquo;only&rdquo;) atau mengeksploitasi air tanah justru ditolak teks. Jawaban tepat: <span class="text-red-600 font-bold">Combine water-efficient technology with responsible water management</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 9 -> W5-LBE-L2-03
        {
          item_id: "W5-LBE-L2-03",
          level: 2,
          topik: "Reading Comprehension",
          subtopik: "Matching Problem to Solution",
          format: "PG_5",
          t_min: 10,
          t_soft: 55,
          shuffle: true,
          passage_id: "W5-LBE-L2-A",
          source_label: "TO-5 Prosus Inten (LBE No. 9)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>A city is losing large amounts of treated water because of damaged pipes. Which solution from <strong>Text B</strong> would most directly address this problem?</p>",
              options: [
                { id: "OPT_A", html: "Using soil-moisture sensors to monitor agricultural land." },
                { id: "OPT_B", html: "Building desalination plants to produce freshwater." },
                { id: "OPT_C", html: "Expanding wastewater treatment facilities." },
                { id: "OPT_D", html: "Using sensors to detect leaks in the water-distribution system." },
                { id: "OPT_E", html: "Increasing groundwater extraction to meet urban demand." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari kata kunci &ldquo;Cities&rdquo; dan &ldquo;treated water&rdquo; di Text B: <span class="text-red-600 font-bold">&ldquo;Cities can also use sensors to detect leaks in water-distribution systems and reduce the loss of treated water.&rdquo;</span></li>' +
                  '<li>Langsung cocok dengan <span class="text-red-600 font-bold">Using sensors to detect leaks in the water-distribution system</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 10 -> W5-LBE-L2-04
        {
          item_id: "W5-LBE-L2-04",
          level: 2,
          topik: "Language in Context",
          subtopik: "Logical Conjunction",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W5-LBE-L2-B",
          source_label: "TO-5 Prosus Inten (LBE No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Which word best completes blank <strong>(10)</strong> in paragraph 1 of Passage L2-B?</p>",
              options: [
                { id: "OPT_A", html: "although" },
                { id: "OPT_B", html: "because" },
                { id: "OPT_C", html: "unless" },
                { id: "OPT_D", html: "whereas" },
                { id: "OPT_E", html: "despite" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lihat hubungan dua klausa: adopsi AI masih menantang (akibat) $\\leftarrow$ <span class="text-red-600 font-bold">50% eksekutif menyebut kurangnya keahlian sebagai hambatan utama (sebab)</span>.</li>' +
                  '<li>Kata sambung sebab yang diikuti klausa lengkap ($S + V$) adalah <span class="text-red-600 font-bold">because</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 11 -> W5-LBE-L2-05
        {
          item_id: "W5-LBE-L2-05",
          level: 2,
          topik: "Language in Context",
          subtopik: "Word Form (Part of Speech)",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W5-LBE-L2-B",
          source_label: "TO-5 Prosus Inten (LBE No. 18)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>Which word best completes blank <strong>(11)</strong> in paragraph 2 (<em>&ldquo;continuous professional _____&rdquo;</em>)?</p>',
              options: [
                { id: "OPT_A", html: "develop" },
                { id: "OPT_B", html: "developed" },
                { id: "OPT_C", html: "development" },
                { id: "OPT_D", html: "developing" },
                { id: "OPT_E", html: "developmental" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lihat struktur frasa objek setelah kata kerja <em>need</em>: <em>continuous</em> (adj) + <em>professional</em> (adj) + <span class="text-red-600 font-bold">NOUN (kata benda)</span>.</li>' +
                  '<li>Bentuk nomina (kata benda) dari <em>develop</em> adalah <span class="text-red-600 font-bold">development</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 12 -> W5-LBE-L2-06
        {
          item_id: "W5-LBE-L2-06",
          level: 2,
          topik: "Language in Context",
          subtopik: "Contextual Vocabulary",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W5-LBE-L2-B",
          source_label: "TO-5 Prosus Inten (LBE No. 20)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>Which word best completes blank <strong>(12)</strong> in the last sentence (<em>&ldquo;organizations must overcome these _____&rdquo;</em>)?</p>',
              options: [
                { id: "OPT_A", html: "benefits" },
                { id: "OPT_B", html: "barriers" },
                { id: "OPT_C", html: "objectives" },
                { id: "OPT_D", html: "outcomes" },
                { id: "OPT_E", html: "opportunities" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Perhatikan kata kerja pendampingnya: <span class="text-red-600 font-bold">overcome (= mengatasi)</span>. Yang harus &ldquo;diatasi&rdquo; adalah hambatan/rintangan, bukan manfaat (<em>benefits</em>) atau peluang (<em>opportunities</em>).</li>' +
                  '<li>Kata benda jamak yang tepat adalah <span class="text-red-600 font-bold">barriers</span>.</li>' +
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
        // No. 13 -> W5-LBE-L3-01
        {
          item_id: "W5-LBE-L3-01",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Main Point of the Passage",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W5-LBE-L3-A",
          source_label: "TO-5 Prosus Inten (LBE No. 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml: "<p>Which statement best captures the main point of Passage L3-A?</p>",
              options: [
                { id: "OPT_A", html: "Advances in pharmaceutical technology have made injections unnecessary for most patients who require drug treatment." },
                { id: "OPT_B", html: "Needle-free drug delivery offers important alternatives to injections, although these methods still have limitations and cannot replace injections in every situation." },
                { id: "OPT_C", html: "Nasal epinephrine and inhaled insulin are more effective than their injectable forms and should eventually become the standard treatments." },
                { id: "OPT_D", html: "The growing development of needle-free medicines is mainly driven by the increasing number of people who are afraid of needles." },
                { id: "OPT_E", html: "Recent medical research has focused primarily on making emergency medicines easier to administer outside hospitals." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Rangkai ide tiap paragraf: P1 kenalkan alternatif bebas jarum; P2 bahas tantangan teknis; P3 tampilkan bukti efektivitas; P4 tekankan tetap ada batas sensasi &amp; tidak menggantikan suntikan di semua situasi.</li>" +
                  '<li>Pernyataan yang menangkap <span class="text-red-600 font-bold">keseimbangan manfaat sekaligus batasannya</span> tanpa melebih-lebihkan adalah <span class="text-red-600 font-bold">Needle-free drug delivery offers important alternatives to injections, although these methods still have limitations and cannot replace injections in every situation</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 14 -> W5-LBE-L3-02
        {
          item_id: "W5-LBE-L3-02",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Vocabulary in Context",
          format: "PG_5",
          t_min: 12,
          t_soft: 55,
          shuffle: true,
          passage_id: "W5-LBE-L3-A",
          source_label: "TO-5 Prosus Inten (LBE No. 5)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>The word <strong>&ldquo;consequential&rdquo;</strong> in paragraph 1 of Passage L3-A is closest in meaning to ...</p>',
              options: [
                { id: "OPT_A", html: "controversial" },
                { id: "OPT_B", html: "costly" },
                { id: "OPT_C", html: "significant" },
                { id: "OPT_D", html: "experimental" },
                { id: "OPT_E", html: "temporary" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Baca kalimat konteksnya: obat tanpa jarum bisa menjadi sangat <em>consequential</em> bagi orang yang takut jarum (yang tadinya sampai menghindari pengobatan penting).</li>" +
                  '<li><em>Consequential</em> bermakna membawa dampak besar / sangat penting $\\rightarrow$ sinonim tepatnya adalah <span class="text-red-600 font-bold">significant</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 15 -> W5-LBE-L3-03
        {
          item_id: "W5-LBE-L3-03",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Progression of Ideas",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W5-LBE-L3-A",
          source_label: "TO-5 Prosus Inten (LBE No. 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Which of the following best describes the progression of ideas in the second and third paragraphs of Passage L3-A?</p>",
              options: [
                { id: "OPT_A", html: "The second paragraph presents the limitations of traditional injections, while the third paragraph explains why those limitations make injections preferable." },
                { id: "OPT_B", html: "The second paragraph describes the challenges of developing needle-free medicines, while the third paragraph presents evidence of their effectiveness and additional potential benefits." },
                { id: "OPT_C", html: "The second paragraph introduces several alternative delivery methods, while the third paragraph argues that nasal administration is superior to all of them." },
                { id: "OPT_D", html: "The second paragraph explains why some medicines cannot be taken orally, while the third paragraph compares the effectiveness of oral and injectable medicines." },
                { id: "OPT_E", html: "The second paragraph focuses on patients' reluctance to receive injections, while the third paragraph explains why that reluctance is medically justified." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek kalimat pembuka kedua paragraf: P2: <span class="text-red-600 font-bold">&ldquo;making a medicine needle-free is more complicated... Each route presents a different challenge.&rdquo;</span> P3: <span class="text-red-600 font-bold">&ldquo;Despite these challenges, clinical studies show... Moreover, not the only advantage...&rdquo;</span></li>' +
                  '<li>Alur P2 (tantangan pengembangan) $\\rightarrow$ P3 (bukti efektivitas &amp; manfaat tambahan) persis pada <span class="text-red-600 font-bold">The second paragraph describes the challenges of developing needle-free medicines, while the third paragraph presents evidence of their effectiveness and additional potential benefits</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 16 -> W5-LBE-L3-04
        {
          item_id: "W5-LBE-L3-04",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Connecting Main Ideas of Paired Texts",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W5-LBE-L3-B",
          source_label: "TO-5 Prosus Inten (LBE No. 6)",
          has_variants: false,
          variants: {
            A: {
              promptHtml: "<p>Which statement best connects the main ideas of <strong>Text A</strong> and <strong>Text B</strong>?</p>",
              options: [
                { id: "OPT_A", html: "The problems identified in Text A show why the technological solutions in Text B may be useful, although they have limitations." },
                { id: "OPT_B", html: "The causes of the water crisis in Text A can be eliminated completely by the technologies described in Text B." },
                { id: "OPT_C", html: "The technologies in Text B are mainly designed to solve problems caused only by urbanization." },
                { id: "OPT_D", html: "The environmental problems discussed in Text A show that technological solutions should never be used." },
                { id: "OPT_E", html: "The two texts suggest that increasing water supplies is more important than changing how people use water." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><span class="text-red-600 font-bold">Text A = memaparkan masalah krisis air</span>; <span class="text-red-600 font-bold">Text B = menawarkan solusi teknologi sekaligus memperingatkan keterbatasannya</span> (biaya, energi, limbah desalinasi).</li>' +
                  '<li>Pernyataan dengan kata ekstrem (&ldquo;completely&rdquo;, &ldquo;never&rdquo;, &ldquo;only&rdquo;) bertentangan langsung dengan teks. Jawaban tepat: <span class="text-red-600 font-bold">The problems identified in Text A show why the technological solutions in Text B may be useful, although they have limitations</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 17 -> W5-LBE-L3-05
        {
          item_id: "W5-LBE-L3-05",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Critical Evaluation of a Policy Plan",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W5-LBE-L3-B",
          source_label: "TO-5 Prosus Inten (LBE No. 10)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>A government plans to spend most of its water budget on new technology, but does not plan to reduce water consumption or improve water management. Based on both texts, what is the strongest criticism of this plan?</p>",
              options: [
                { id: "OPT_A", html: "The technology may increase water availability, but it will not address all the factors contributing to water shortages." },
                { id: "OPT_B", html: "The government should avoid technology because it always causes irreversible environmental problems." },
                { id: "OPT_C", html: "Reducing water consumption is unnecessary if new water sources are available." },
                { id: "OPT_D", html: "Water shortages are mainly caused by a lack of advanced technology." },
                { id: "OPT_E", html: "Investing in technology will automatically guarantee equal access to clean water." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kedua teks tegas menyatakan: <span class="text-red-600 font-bold">&ldquo;requires more than finding new water sources&rdquo;</span> (Text A) dan <span class="text-red-600 font-bold">&ldquo;technology alone cannot solve the water crisis&rdquo;</span> (Text B).</li>' +
                  '<li>Jadi kritik terkuat yang seimbang (tanpa menolak teknologi secara ekstrem) adalah <span class="text-red-600 font-bold">The technology may increase water availability, but it will not address all the factors contributing to water shortages</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 18 -> W5-LBE-L3-06 (PGK_TABEL Correct/Incorrect)
        {
          item_id: "W5-LBE-L3-06",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Cross-Text Detail Verification",
          format: "PGK_TABEL",
          t_min: 14,
          t_soft: 90,
          shuffle: true,
          passage_id: "W5-LBE-L3-B",
          source_label: "Pengembangan dari TO-5 Prosus Inten (LBE Text A & B)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Determine whether each statement below is <strong>CORRECT</strong> or <strong>INCORRECT</strong> based on <strong>Text A</strong> and <strong>Text B</strong>!</p>",
              colLabels: ["Correct", "Incorrect"],
              colCodes: ["C", "I"],
              rows: [
                {
                  id: "R1",
                  html: "Excessive groundwater extraction in coastal regions can cause seawater to enter freshwater supplies."
                },
                {
                  id: "R2",
                  html: "Desalination is completely free of environmental side effects regardless of how its waste is handled."
                },
                {
                  id: "R3",
                  html: "Wastewater treatment allows previously used water to be made available again for reuse."
                },
                {
                  id: "R4",
                  html: "Both texts agree that technological innovation must be paired with responsible consumption and sound management."
                }
              ],
              ansB64: _e("1C-2I-3C-4C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Correct</span>):</strong> Sesuai kalimat ke-6 Text A tentang intrusi air laut di wilayah pesisir.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Incorrect</span>):</strong> Text B tegas memperingatkan limbah desalinasi <span class="text-red-600 font-bold">&ldquo;can harm marine ecosystems if it is not managed properly&rdquo;</span>.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Correct</span>):</strong> Sesuai kalimat ke-2 Text B (<em>make used water available for reuse</em>).</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Correct</span>):</strong> Inti kesepakatan akhir di kedua teks.</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 4 — PENALARAN TINGGI CEFR B2 (No. 19 s.d. No. 24)
      ====================================================================== */
      4: [
        // No. 19 -> W5-LBE-L4-01
        {
          item_id: "W5-LBE-L4-01",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Inference from Technical Discussion",
          format: "PG_5",
          t_min: 12,
          t_soft: 80,
          shuffle: true,
          passage_id: "W5-LBE-L4-A",
          source_label: "TO-5 Prosus Inten (LBE No. 2)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>What can be inferred from the discussion of nasal epinephrine in paragraph 2?</p>",
              options: [
                { id: "OPT_A", html: "A medicine can be given effectively without an injection simply by increasing its dosage." },
                { id: "OPT_B", html: "The effectiveness of an alternative delivery method may depend on whether it can overcome physical barriers that interfere with drug absorption." },
                { id: "OPT_C", html: "Nasal administration is generally more effective than injection because medicines always enter the bloodstream faster through the nose." },
                { id: "OPT_D", html: "Most injectable medicines cannot be administered through the nose because none of them are water-soluble." },
                { id: "OPT_E", html: "Researchers developed nasal epinephrine mainly because injections are ineffective against food allergies." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Baca kalimat penutup P2: ilmuwan harus mengatasi membran hidung yang tertutup rapat (<span class="text-red-600 font-bold">tightly sealed membranes</span>) yang memperlambat penyerapan epinefrin.</li>' +
                  '<li>Inferensi umumnya: keberhasilan metode alternatif bergantung pada <span class="text-red-600 font-bold">kemampuan mengatasi hambatan fisik yang mengganggu penyerapan obat</span> (<em>whether it can overcome physical barriers that interfere with drug absorption</em>).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 20 -> W5-LBE-L4-02
        {
          item_id: "W5-LBE-L4-02",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Author's Rhetorical Purpose",
          format: "PG_5",
          t_min: 12,
          t_soft: 80,
          shuffle: true,
          passage_id: "W5-LBE-L4-A",
          source_label: "TO-5 Prosus Inten (LBE No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>What is the main purpose of the statement <strong>&ldquo;needle-free does not mean sensation-free&rdquo;</strong> in the final paragraph?</p>',
              options: [
                { id: "OPT_A", html: "To suggest that needle-free medicines are generally less effective than injections." },
                { id: "OPT_B", html: "To emphasize that patients who fear needles should continue to rely exclusively on injections." },
                { id: "OPT_C", html: "To acknowledge a limitation of needle-free methods while maintaining the overall argument in their favor." },
                { id: "OPT_D", html: "To explain why nasal sprays are unsuitable for patients with severe allergies." },
                { id: "OPT_E", html: "To show that alternative drug-delivery methods have completely failed to reduce discomfort." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lihat struktur paragraf penutup: diawali konsesi (<em>Nevertheless...</em>), mengakui sensasi tak nyaman (karet menjepret / iritasi tenggorokan), lalu ditutup <span class="text-red-600 font-bold">&ldquo;Even so... could make the difference between delaying treatment and receiving it promptly.&rdquo;</span></li>' +
                  '<li>Pola konsesi ini bertujuan <span class="text-red-600 font-bold">mengakui keterbatasan sambil tetap mempertahankan argumen utama yang mendukung alternatif bebas jarum</span> (<em>acknowledge a limitation of needle-free methods while maintaining the overall argument in their favor</em>).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 21 -> W5-LBE-L4-03 (PGK_MULTI_2 — Choose TWO, P1+P3)
        {
          item_id: "W5-LBE-L4-03",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Multi-Detail Verification",
          format: "PGK_MULTI_2",
          t_min: 14,
          t_soft: 95,
          shuffle: true,
          passage_id: "W5-LBE-L4-A",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (LBE Passage 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Choose <strong>TWO</strong> statements that are <strong>SUPPORTED</strong> by Passage L4-A!</p>",
              options: [
                { id: "P1", html: "Some medications have traditionally required injections because they would be broken down in the digestive system if swallowed." },
                { id: "P2", html: "Inhaled insulin has been shown to begin acting more slowly than injected mealtime insulin." },
                { id: "P3", html: "Clinical studies found that nasal epinephrine reaches bloodstream levels comparable to injected epinephrine." },
                { id: "P4", html: "Jet injections produce zero physical sensation on the patient's skin." },
                { id: "P5", html: "All currently available injectable drugs have already been replaced by nasal sprays in Japan and the U.S." }
              ],
              ansB64: _e("P1+P3"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Benar</span>):</strong> P2 eksplisit menyebut &ldquo;would be destroyed during digestion&rdquo;.</li>' +
                  "<li><strong>Pernyataan 2 (Salah):</strong> Terbalik! P3 menyebut <em>inhaled insulin</em> bekerja lebih cepat (<em>faster</em>), bukan lebih lambat.</li>" +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Benar</span>):</strong> P3 menyebut &ldquo;yields epinephrine levels comparable to those of the injected version&rdquo;.</li>' +
                  "<li><strong>Pernyataan 4 &amp; 5 (Salah):</strong> <em>Jet injection</em> terasa seperti jepretan karet gelang, dan metode bebas jarum tidak menggantikan semua suntikan.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 22 -> W5-LBE-L4-04
        {
          item_id: "W5-LBE-L4-04",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Central Argument",
          format: "PG_5",
          t_min: 12,
          t_soft: 80,
          shuffle: true,
          passage_id: "W5-LBE-L4-B",
          source_label: "TO-5 Prosus Inten (LBE No. 11)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Which statement best captures the central argument developed in Passage L4-B?</p>",
              options: [
                { id: "OPT_A", html: "Technological advancement primarily increases employment in digital industries while eliminating all opportunities in traditional sectors." },
                { id: "OPT_B", html: "The expansion of technology-related employment demonstrates that technological progress inevitably improves every worker's economic security." },
                { id: "OPT_C", html: "Technological transformation produces uneven occupational outcomes, requiring employment projections to be interpreted alongside broader workforce conditions." },
                { id: "OPT_D", html: "The decline of factory employment indicates that workers should abandon traditional industries in favor of specialized AI occupations." },
                { id: "OPT_E", html: "Differences in projected employment growth are determined exclusively by how much occupations depend on artificial intelligence." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Satukan pesan utama P1 (peluang tumbuh di sektor digital &amp; tradisional berbantuan teknologi) dan P2 (<span class="text-red-600 font-bold">dampak tidak merata + persentase pertumbuhan harus dibaca bersama ukuran basis tenaga kerja awal</span>).</li>' +
                  '<li>Klaim bahwa sektor tradisional musnah salah (operator peralatan pertanian justru tumbuh $+30\\%$!), dan kata ekstrem seperti &ldquo;inevitably&rdquo;/&ldquo;exclusively&rdquo; keliru. Jawaban paling tepat: <span class="text-red-600 font-bold">Technological transformation produces uneven occupational outcomes, requiring employment projections to be interpreted alongside broader workforce conditions</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 23 -> W5-LBE-L4-05
        {
          item_id: "W5-LBE-L4-05",
          level: 4,
          topik: "Quantitative Literacy in English",
          subtopik: "Infographic Calculation",
          format: "PG_5",
          t_min: 12,
          t_soft: 80,
          shuffle: true,
          passage_id: "W5-LBE-L4-B",
          source_label: "TO-5 Prosus Inten (LBE No. 13)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Suppose an economy initially employs $150{,}000$ AI and Machine Learning Specialists and $800{,}000$ Assembly and Factory Workers. If the projected changes in the infographic table occur, which outcome is most consistent with the data?</p>",
              options: [
                { id: "OPT_A", html: "AI-related employment increases by 60,000, while factory employment decreases by 40,000." },
                { id: "OPT_B", html: "AI-related employment increases by 40,000, while factory employment decreases by 60,000." },
                { id: "OPT_C", html: "AI-related employment increases by 60,000, while factory employment decreases by 20,000." },
                { id: "OPT_D", html: "AI-related employment increases by 30,000, while factory employment decreases by 40,000." },
                { id: "OPT_E", html: "AI-related employment increases by 45,000, while factory employment decreases by 50,000." }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Ambil persen dari tabel infografis: AI Specialists $= +40\\%$, Assembly &amp; Factory Workers $= -5\\%$.</li>" +
                  '<li>Hitung langsung: Kenaikan AI $= 40\\% \\times 150{,}000 =$ <span class="text-red-600 font-bold">$+60{,}000$</span>; Penurunan Pabrik $= 5\\% \\times 800{,}000 =$ <span class="text-red-600 font-bold">$-40{,}000$</span>.</li>' +
                  '<li>Jawaban yang tepat adalah <span class="text-red-600 font-bold">AI-related employment increases by 60,000, while factory employment decreases by 40,000</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 24 -> W5-LBE-L4-06 (PGK_TABEL Correct/Incorrect)
        {
          item_id: "W5-LBE-L4-06",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Infographic & Text Verification",
          format: "PGK_TABEL",
          t_min: 14,
          t_soft: 95,
          shuffle: true,
          passage_id: "W5-LBE-L4-B",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (LBE Passage 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Determine whether each statement below is <strong>CORRECT</strong> or <strong>INCORRECT</strong> based on Passage L4-B and its infographic table!</p>",
              colLabels: ["Correct", "Incorrect"],
              colCodes: ["C", "I"],
              rows: [
                {
                  id: "R1",
                  html: "Agricultural Equipment Operators are projected to experience positive employment growth of 30%."
                },
                {
                  id: "R2",
                  html: "Because AI Specialists have the highest growth rate (+40%), the table guarantees they will create more absolute jobs than Education jobs (+10%)."
                },
                {
                  id: "R3",
                  html: "Assembly and Factory Workers represent the only job family in the table showing a projected decline."
                },
                {
                  id: "R4",
                  html: "The passage warns policymakers not to confuse percentage growth rates with absolute job creation numbers."
                }
              ],
              ansB64: _e("1C-2I-3C-4C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Correct</span>):</strong> Tertera eksplisit di baris ke-4 tabel ($+30\\%$, Growth).</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Incorrect</span>):</strong> Teks justru membantah ini! Jumlah absolut bergantung pada <span class="text-red-600 font-bold">initial employment base</span>.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Correct</span>):</strong> Dari 6 baris tabel, hanya baris terakhir ($-5\\%$) yang berstatus Decline.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Correct</span>):</strong> Sesuai kalimat penutup P2 (<em>must distinguish between projected growth rates and actual employment opportunities</em>).</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 5 — HOTS PUNCAK CEFR B2–C1 (No. 25 s.d. No. 30)
      ====================================================================== */
      5: [
        // No. 25 -> W5-LBE-L5-01
        {
          item_id: "W5-LBE-L5-01",
          level: 5,
          topik: "Critical Reasoning in Reading",
          subtopik: "Challenging a Flawed Conclusion",
          format: "PG_5",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "W5-LBE-L5-A",
          source_label: "TO-5 Prosus Inten (LBE No. 12)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>A researcher concludes that AI and Machine Learning Specialists will generate more additional jobs than Information Security Analysts simply because their projected growth rate is higher ($40\\%$ vs $31\\%$). Which evaluation most effectively challenges this conclusion?</p>",
              options: [
                { id: "OPT_A", html: "The conclusion is invalid because percentage growth rates can never be compared across different occupational categories." },
                { id: "OPT_B", html: "The conclusion overlooks the possibility that Information Security Analysts have a larger initial employment base, which could affect the absolute number of additional jobs." },
                { id: "OPT_C", html: "The conclusion is incorrect because Information Security Analysts are projected to experience a decline in employment." },
                { id: "OPT_D", html: "The conclusion assumes that all occupations will experience identical changes in labor productivity." },
                { id: "OPT_E", html: "The conclusion fails because the projected growth of AI specialists is necessarily offset by declining factory employment." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Terapkan langsung prinsip kritis di paragraf 2: persentase pertumbuhan saja tidak bisa menentukan jumlah absolut tambahan pekerjaan tanpa tahu <span class="text-red-600 font-bold">initial employment base</span>!</li>' +
                  '<li>Misal: $31\\%$ dari $1$ juta orang ($310$ ribu) jauh lebih besar daripada $40\\%$ dari $100$ ribu orang ($40$ ribu). Evaluasi paling tajam: <span class="text-red-600 font-bold">The conclusion overlooks the possibility that Information Security Analysts have a larger initial employment base, which could affect the absolute number of additional jobs</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 26 -> W5-LBE-L5-02
        {
          item_id: "W5-LBE-L5-02",
          level: 5,
          topik: "Critical Reasoning in Reading",
          subtopik: "Evaluating Policy Design",
          format: "PG_5",
          t_min: 12,
          t_soft: 90,
          shuffle: true,
          passage_id: "W5-LBE-L5-A",
          source_label: "TO-5 Prosus Inten (LBE No. 14)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Which policy would most directly address the labor-market challenges described in Passage L5-A without making an unsupported assumption about future employment?</p>",
              options: [
                { id: "OPT_A", html: "Direct the majority of public funding exclusively toward AI education because the occupation has the highest projected growth rate." },
                { id: "OPT_B", html: "Restrict the adoption of automation until every potentially affected worker has obtained alternative employment." },
                { id: "OPT_C", html: "Require workers in declining occupations to pursue identical training programs regardless of their previous experience." },
                { id: "OPT_D", html: "Develop adaptable reskilling programs informed by workers' existing competencies, changing occupational demands, and realistic employment opportunities." },
                { id: "OPT_E", html: "Prioritize occupations with lower projected growth rates because their employment prospects are less affected by technological change." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Singkirkan kebijakan ekstrem atau berdasar asumsi keliru: memusatkan dana ke AI saja terjebak pada asumsi &ldquo;growth rate tertinggi = lowongan terbanyak&rdquo;; melarang otomatisasi atau menyeragamkan pelatihan tidak realistis.</li>" +
                  '<li>Kebijakan yang paling selaras dengan seluruh paragraf 2 adalah <span class="text-red-600 font-bold">Develop adaptable reskilling programs informed by workers\' existing competencies, changing occupational demands, and realistic employment opportunities</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 27 -> W5-LBE-L5-03
        {
          item_id: "W5-LBE-L5-03",
          level: 5,
          topik: "Critical Reasoning in Reading",
          subtopik: "Identifying Missing Data",
          format: "PG_5",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "W5-LBE-L5-A",
          source_label: "TO-5 Prosus Inten (LBE No. 15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Which additional piece of information would be most useful for determining whether the projected growth of AI-related occupations will create more jobs than the projected decline in factory employment?</p>",
              options: [
                { id: "OPT_A", html: "The average educational qualifications of workers in AI-related and factory occupations." },
                { id: "OPT_B", html: "The proportion of AI specialists who work remotely compared with factory workers." },
                { id: "OPT_C", html: "The initial workforce sizes of both occupations, together with their projected employment changes over the same period." },
                { id: "OPT_D", html: "The number of countries investing in AI research and agricultural modernization." },
                { id: "OPT_E", html: "The average salaries of workers in occupations experiencing positive and negative growth." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Untuk membandingkan jumlah absolut pekerjaan baru ($+40\\% \\times N_{\\text{AI}}$) vs jumlah pekerjaan hilang ($-5\\% \\times N_{\\text{Factory}}$), variabel wajib yang belum diketahui adalah <span class="text-red-600 font-bold">ukuran awal tenaga kerja ($N_{\\text{AI}}$ dan $N_{\\text{Factory}}$) pada periode yang sama</span>.</li>' +
                  '<li>Jawaban paling persis adalah <span class="text-red-600 font-bold">The initial workforce sizes of both occupations, together with their projected employment changes over the same period</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 28 -> W5-LBE-L5-04
        {
          item_id: "W5-LBE-L5-04",
          level: 5,
          topik: "Advanced Grammar in Context",
          subtopik: "Future Perfect Tense",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W5-LBE-L5-B",
          source_label: "TO-5 Prosus Inten (LBE No. 17)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>Which verb form best completes blank <strong>(28)</strong> in the Executive Brief (<em>&ldquo;77% of surveyed employers _____ their existing workforce development strategies by the end of 2030&rdquo;</em>)?</p>',
              options: [
                { id: "OPT_A", html: "finalize" },
                { id: "OPT_B", html: "will finalize" },
                { id: "OPT_C", html: "will have finalized" },
                { id: "OPT_D", html: "have finalized" },
                { id: "OPT_E", html: "had finalized" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Temukan penanda waktu emas di akhir klausa: <span class="text-red-600 font-bold">&ldquo;by the end of 2030&rdquo;</span> (= menjelang/paling lambat akhir tahun 2030).</li>' +
                  '<li>Rumus wajib penanda <em>by + waktu masa depan</em>: gunakan <span class="text-red-600 font-bold">Future Perfect Tense = will + have + V3 $\\implies$ will have finalized</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 29 -> W5-LBE-L5-05
        {
          item_id: "W5-LBE-L5-05",
          level: 5,
          topik: "Advanced Grammar in Context",
          subtopik: "Modal Passive Voice",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W5-LBE-L5-B",
          source_label: "TO-5 Prosus Inten (LBE No. 19)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>Which verb phrase best completes blank <strong>(29)</strong> in the Executive Brief (<em>&ldquo;as some employees _____ when AI is capable of replicating their tasks&rdquo;</em>)?</p>',
              options: [
                { id: "OPT_A", html: "may replace" },
                { id: "OPT_B", html: "may be displaced" },
                { id: "OPT_C", html: "may have displacing" },
                { id: "OPT_D", html: "are displace" },
                { id: "OPT_E", html: "have displaced" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek makna subjek kalimat: <em>some employees</em> adalah pihak yang <span class="text-red-600 font-bold">tergantikan/tergeser oleh AI</span> $\\implies$ wajib berbentuk <span class="text-red-600 font-bold">Kalimat Pasif (<em>Passive Voice</em>)</span>!</li>' +
                  '<li>Rumus modal pasif baku: <span class="text-red-600 font-bold">modal (<em>may</em>) + <em>be</em> + V3 $\\implies$ may be displaced</span>. Bentuk <em>may replace</em> &amp; <em>have displaced</em> aktif, sedangkan <em>may have displacing</em> &amp; <em>are displace</em> salah tata bahasa.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 30 -> W5-LBE-L5-06 (PGK_MULTI_2 — Choose TWO, P2+P4, shuffle: false karena opsi 5 "None of the commenters")
        {
          item_id: "W5-LBE-L5-06",
          level: 5,
          topik: "Reading Comprehension",
          subtopik: "Forum Thread Stance Synthesis",
          format: "PGK_MULTI_2",
          t_min: 14,
          t_soft: 95,
          shuffle: false,
          passage_id: "W5-LBE-L5-B",
          source_label: "Pengembangan HOTS dari TO-5 Prosus Inten (LBE Passage 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Choose <strong>TWO</strong> commenters in the Online Discussion Thread who <strong>AGREE</strong> with Clara's proposal to invest in reskilling existing workers rather than simply replacing them!</p>",
              options: [
                { id: "P1", html: "Bram" },
                { id: "P2", html: "Dr. Amina" },
                { id: "P3", html: "Leo" },
                { id: "P4", html: "Riku" },
                { id: "P5", html: "None of the commenters" }
              ],
              ansB64: _e("P2+P4"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek sikap Clara: <span class="text-red-600 font-bold">investasi pelatihan ulang (<em>reskilling</em>)</span> agar karyawan lama bisa beradaptasi bersama AI.</li>' +
                  '<li>Cek tiap komentator: Bram = Kontra (ingin langsung mengganti dengan lulusan baru); <span class="text-red-600 font-bold">Dr. Amina = PRO</span> (&ldquo;Clara is right... targeted AI training&rdquo;); Leo = Nyasar (bahas mesin kopi rusak); <span class="text-red-600 font-bold">Riku = PRO</span> (&ldquo;Structured upskilling subsidies... complement AI&rdquo;).</li>' +
                  '<li>Jadi dua pendukungnya adalah <span class="text-red-600 font-bold">Dr. Amina</span> dan <span class="text-red-600 font-bold">Riku</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ]
    }
  };
})();
// END_OF_QUESTIONS_W5_LBE_VERIFIED