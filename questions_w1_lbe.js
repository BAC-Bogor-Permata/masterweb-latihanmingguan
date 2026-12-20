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

  // Passage L1-A (114 Words, CEFR A2-B1 | Applies to No. 1-3)
  window.LATIHAN_PASSAGES["W1-LBE-L1-A"] = {
    title: "Passage L1-A • How Refrigerators Keep Food Fresh (CEFR A2–B1)",
    html:
      "<p>Fresh food spoils quickly when left in a warm kitchen because tiny organisms called bacteria grow rapidly at room temperature. Before electric refrigerators became common in the early twentieth century, families had to buy groceries almost every day or preserve meat with heavy layers of salt.</p>" +
      "<p>A modern refrigerator solves this problem by keeping its interior at around 4&deg;C. Cold air does not actually kill most food bacteria, but <strong>it</strong> slows their growth dramatically. As a result, milk, vegetables, and cooked leftovers can stay safe to eat for several days instead of only a few hours. However, food should still be stored in sealed containers so bacteria from the air cannot land on it easily.</p>"
  };

  // Passage L1-B (116 Words, CEFR A2-B1 | Applies to No. 4-6)
  window.LATIHAN_PASSAGES["W1-LBE-L1-B"] = {
    title: "Passage L1-B • Sea Spray & Coastal Cliff Weathering (CEFR A2–B1)",
    html:
      "<p>Visitors walking along rocky coastlines often notice small holes and cracks covering the cliffs near the ocean. Many people assume that only heavy waves cause this damage, yet sea spray plays a major role as well. Every time ocean waves crash against the shore, tiny drops of salty water splash onto the cliff walls and seep into small pores in the stone.</p>" +
      "<p>When the sun comes out, the water evaporates quickly, leaving solid salt crystals behind inside those tiny spaces. Over months and years, more salty spray enters the stone and makes the crystals grow larger. Just like a small wedge pushed into wood, the expanding crystals slowly break off thin flakes of rock.</p>"
  };

  // Passage L2-A (146 Words, CEFR B1 | Applies to No. 7-9)
  window.LATIHAN_PASSAGES["W1-LBE-L2-A"] = {
    title: "Passage L2-A • Ignaz Semmelweis & Handwashing (CEFR B1)",
    html:
      "<p>In the 1840s, a Hungarian physician named Ignaz Semmelweis worked at a large hospital in Vienna that operated two maternity clinics. Clinic One, staffed by doctors and medical students, suffered a shocking maternal death rate of around 10 percent from childbed fever. Clinic Two, run entirely by midwives, recorded a death rate below 3 percent.</p>" +
      "<p>Semmelweis noticed one crucial difference: doctors in Clinic One regularly dissected dead bodies in the morning before delivering babies in the afternoon, whereas midwives never performed autopsies. Even though bacteria had not yet been discovered, Semmelweis hypothesized that invisible &ldquo;cadaverous particles&rdquo; clung to the doctors' hands. In 1847, he required every doctor in Clinic One to wash their hands with a chlorinated lime solution before examining patients. Within months, mortality in Clinic One dropped below 2 percent. Sadly, many senior physicians rejected his findings because <strong>they</strong> felt offended by the suggestion that doctors' hands could spread disease.</p>"
  };

  // Passage L2-B (148 Words, CEFR B1 | Applies to No. 10-12)
  window.LATIHAN_PASSAGES["W1-LBE-L2-B"] = {
    title: "Passage L2-B • Freeze-Thaw Weathering on Mountain Highways (CEFR B1)",
    html:
      "<p>Drivers traveling across mountain highways in spring frequently encounter deep potholes that were not there the previous autumn. Although heavy trucks certainly wear down asphalt, the primary culprit in cold regions is a physical process called freeze-thaw weathering.</p>" +
      "<p>During mild afternoons, rain or melted snow trickles into microscopic cracks in the pavement. When night falls and temperatures drop below 0&deg;C, the trapped water freezes into solid ice. Unlike most substances that shrink when cooled, water expands by roughly 9 percent in volume upon freezing. This expansion exerts immense outward force against the surrounding asphalt, widening the tiny cracks bit by bit. Besides freeze-thaw pressure, road crews also spread de-icing salt during winter storms, which corrodes steel bars inside concrete bridges. After dozens of freezing and melting cycles, weakened sections of the road crumble beneath passing tires.</p>"
  };

  // Passage L3-A (TO-1 Prosus Inten — Louis Pasteur & Spontaneous Generation | Applies to No. 13-15)
  window.LATIHAN_PASSAGES["W1-LBE-L3-A"] = {
    title: "Passage L3-A • Louis Pasteur & Spontaneous Generation (TO-1 Prosus Inten)",
    html:
      "<p>Allowing food to stand for some time makes it putrefy. When the putrefied material is examined microscopically, it is found to be teeming with bacteria. Where do these bacteria come from, since they are not seen in fresh food? Even until the mid-nineteenth century, many people believed that such microorganisms originated by spontaneous generation, a hypothetical process by which living organisms develop from non-living matter.</p>" +
      "<p>The most powerful opponent of the theory of spontaneous generation was the French chemist and microbiologist Louis Pasteur (1822&ndash;1895). Pasteur showed that structures present in air closely resemble the microorganisms seen in putrefying materials. He did this by passing air through guncotton filters, the fibres of which stop solid particles. After the guncotton was dissolved in an alcoholic mixture, the particles that it had trapped fell to the bottom of the liquid and were examined on a microscope slide. Pasteur found that in ordinary air there exists a variety of solid structures ranging in size from 0.01 mm to more than 1.0 mm. Many of these bodies resembled the reproductive structures of common moulds, single-celled animals, and various other microbial cells. As many as 20 to 30 of them were found in fifteen litres of ordinary air, and they could not be distinguished from the organisms found in much larger numbers in putrefying materials. Pasteur concluded that the organisms found in putrefying materials originated from the organized bodies present in the air. He postulated that these bodies are constantly being deposited on all objects.</p>" +
      "<p>Pasteur showed that if a nutrient solution was sealed in a glass flask and heated to boiling to destroy all the living organisms contaminating <strong>it</strong>, it never putrefied. The proponents of spontaneous generation declared that fresh air was necessary for spontaneous generation and that the air inside the sealed flask was affected in some way by heating so that it would no longer support spontaneous generation. Pasteur constructed a swan-necked flask in which putrefying materials could be heated to boiling, but air could re-enter. The bends in the neck prevented microorganisms from getting in the flask. Material sterilized in such a flask did not putrefy.</p>" +
      "<p>Another theory accepted as true by the end of the 1800s was aether theory stating that light propagated through a medium. However, Michelson and Morley disproved the aether theory by their experiment.</p>"
  };

  // Passage L3-B (TO-1 Prosus Inten — Death Valley Salt Weathering | Applies to No. 16-18)
  window.LATIHAN_PASSAGES["W1-LBE-L3-B"] = {
    title: "Passage L3-B • Death Valley Salt Weathering (TO-1 Prosus Inten)",
    html:
      "<p>California's Death Valley is one of the hottest, most arid places in North America. One thing is for sure. The valley has much salt. And salt can damage rocks impressively. Inhabitants of areas elsewhere, where streets and highways are salted to control ice, are familiar with the resulting rust and deterioration on cars. That attests to the chemically corrosive nature of salt, but it is not the way salt destroys rocks. Salt breaks rocks apart principally by a process called crystal prying and wedging. This happens not by soaking the rocks in salt water, but by moistening their bottoms with salt water. Such conditions exist in many areas along the eastern edge of central Death Valley. There, salty water rises from the groundwater table by capillary action through tiny spaces in sediment until it reaches the surface.</p>" +
      "<p>Most stones have capillary passages that suck salt water from the wet ground. Death Valley provides an ultra-dry atmosphere and high daily temperatures, which promote evaporation and the formation of salt crystals along the cracks or other openings within stones. These crystals grow as long as salt water is available. <em>Like tree roots breaking up a sidewalk, the growing crystals exert pressure on the rock and eventually pry the rock apart along planes of weakness, such as banding in metamorphic rocks, bedding in sedimentary rocks, or pre-existing or incipient fractures, and along boundaries between individual mineral crystals or grains.</em> Besides crystal growth, the expansion of halite crystals (the same as everyday table salt) by heating and of sulphates and similar salts by hydration can contribute additional stresses that lead to rocks cracking. A rock durable enough to have withstood natural conditions for a very long time in other areas could probably be shattered into small pieces by salt weathering within a few generations.</p>" +
      "<p>The dominant salt in Death Valley is halite, or sodium chloride, but other salts, mostly carbonates and sulphates, also cause prying and wedging, as does ordinary ice. Weathering by a variety of salts, though often subtle, is a worldwide phenomenon. Not restricted to arid regions, intense salt weathering occurs mostly in salt-rich places like the seashore, near the large saline lakes in the Dry Valleys of Antarctica, and in desert sections of Australia, New Zealand, and central Asia.</p>"
  };

  // Passage L4-A (194 Words, CEFR B2 | Applies to No. 19-21)
  window.LATIHAN_PASSAGES["W1-LBE-L4-A"] = {
    title: "Passage L4-A • Antimicrobial Resistance & Stewardship (CEFR B2)",
    html:
      "<p>Since the mass production of penicillin in the 1940s, antibiotics have transformed once-fatal bacterial infections into routinely curable conditions. Yet global health agencies now warn that this medical triumph is steadily eroding due to antimicrobial resistance (AMR). Contrary to popular belief, it is not the human body that becomes resistant to antibiotics; rather, the bacteria themselves evolve survival traits whenever they are repeatedly exposed to sub-lethal doses of drugs.</p>" +
      "<p>Two everyday habits accelerate this evolutionary race. First, patients often demand antibiotics for viral illnesses such as the common cold, even though antibiotics have zero effect on viruses. Second, many individuals stop taking prescribed antibiotic courses as soon as their symptoms fade, leaving the hardiest surviving bacteria free to multiply and pass resistance genes to other microbes. Beyond clinics, industrial livestock farming accounts for roughly 70 percent of global antibiotic sales, largely to prevent disease in overcrowded barns rather than to treat sick animals. Because developing a single new class of antibiotics takes over a decade and yields far lower profits than chronic-disease medications, pharmaceutical investment has slowed sharply. Without strict stewardship in both hospitals and agriculture, routine surgeries could soon carry nineteenth-century levels of risk.</p>"
  };

  // Passage L4-B (195 Words, CEFR B2 | Applies to No. 22-24)
  window.LATIHAN_PASSAGES["W1-LBE-L4-B"] = {
    title: "Passage L4-B • Salt Crystallization at Petra, Jordan (CEFR B2)",
    html:
      "<p>Carved directly into rose-red sandstone cliffs more than two thousand years ago, the ancient city of Petra in Jordan has survived earthquakes and shifting empires. Today, however, conservators warn that its famous facades face an insidious microscopic threat: salt crystallization. Like the rocks of Death Valley, Petra's porous sandstone draws salty groundwater upward from the valley floor through capillary networks.</p>" +
      "<p>Once moisture reaches the dry desert air at the monument's surface, evaporation leaves behind concentrated deposits of halite and gypsum inside the stone pores. Over repeated dry-wet seasonal cycles, <strong>the process</strong> generates internal pressures strong enough to detach carved decorations layer by layer. Conservators previously attempted to seal the cliff faces with synthetic water-repellent coatings to block rain from entering. Unexpectedly, those sealants accelerated decay because salty groundwater continued rising from behind the rock and became trapped directly beneath the impermeable film, causing whole slabs of stone to blister and peel away. Modern preservation teams now favor breathable sacrificial lime plasters that intentionally draw salts outward into a removable outer layer, protecting the irreplaceable sandstone underneath.</p>"
  };

  // Passage L5-A — Paired Texts (216 Words, CEFR B2-C1 | Applies to No. 25-27)
  window.LATIHAN_PASSAGES["W1-LBE-L5-A"] = {
    title: "Passage L5-A • Paired Texts: Cold Food Irradiation (CEFR B2–C1)",
    html:
      '<div class="space-y-4">' +
        '<div class="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-2">' +
          '<div class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[11px] font-extrabold uppercase tracking-wider">Text 1</div>' +
          '<p class="text-slate-800 leading-relaxed">Since Louis Pasteur\'s nineteenth-century breakthroughs, thermal pasteurization has remained the gold standard for destroying harmful microbes in milk and juices. However, high heat alters delicate flavors, reduces heat-sensitive vitamins like vitamin C, and cannot sterilize dry spices or fresh berries without cooking them. Food scientists increasingly advocate cold irradiation&mdash;exposing packaged food to controlled ionizing rays&mdash;to neutralize bacteria and parasites without raising temperature. Decades of World Health Organization reviews confirm that irradiated food does not become radioactive, stays fresher significantly longer, and cuts post-harvest spoilage in warm developing nations by up to 30 percent.</p>' +
        "</div>" +
        '<div class="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2">' +
          '<div class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[11px] font-extrabold uppercase tracking-wider">Text 2</div>' +
          '<p class="text-slate-800 leading-relaxed">Proponents of food irradiation often dismiss public hesitation as mere scientific illiteracy, yet consumer skepticism reflects practical concerns beyond radioactivity myths. Irradiation facilities require massive upfront capital and strict regulatory oversight, concentrating processing power in the hands of a few large corporations while sidelining small regional farms. Furthermore, critics warn that relying on end-of-line radiation to &ldquo;clean&rdquo; contaminated meat or produce could tempt producers to relax hygiene standards earlier in the supply chain. Rather than replacing thermal pasteurization or rigorous farm sanitation, irradiation should remain a narrowly targeted tool for high-risk dry goods and spices, accompanied by clear package labeling.</p>' +
        "</div>" +
      "</div>"
  };

  // Passage L5-B — Academic Forum Thread (224 Words, CEFR B2-C1 | Applies to No. 28-30)
  window.LATIHAN_PASSAGES["W1-LBE-L5-B"] = {
    title: "Passage L5-B • Academic Forum Thread: Road Salt on Heritage Corridors (CEFR B2–C1)",
    html:
      '<div class="space-y-3">' +
        '<div class="rounded-xl border-2 border-blue-300 bg-blue-50/60 p-4 space-y-1.5">' +
          '<div class="flex items-center gap-2">' +
            '<span class="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">HL</span>' +
            '<div>' +
              '<p class="text-xs font-extrabold text-blue-950 leading-tight">Dr. Hannah Lindqvist <span class="font-semibold text-blue-700">(Civil Engineer)</span></p>' +
              '<span class="inline-block text-[10px] font-bold uppercase tracking-wider text-blue-600">Original Post (Topic Starter)</span>' +
            "</div>" +
          "</div>" +
          '<p class="text-slate-800 text-sm leading-relaxed pt-1">&ldquo;Every winter, northern cities spread millions of tons of rock salt onto roads to melt ice. While cheap in the short run, rock salt infiltrates concrete bridge decks and historic stone arches, accelerating salt-crystal cracking and steel corrosion. Municipalities should phase out road salt on heritage corridors and switch to heated pavement or calcium magnesium acetate (CMA), despite higher upfront costs.&rdquo;</p>' +
        "</div>" +
        '<div class="pl-2 sm:pl-4 border-l-2 border-slate-200 space-y-2.5">' +
          '<div class="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1">' +
            '<p class="text-xs font-extrabold text-slate-900">Tomas Herrera</p>' +
            '<p class="text-slate-700 text-sm leading-relaxed">&ldquo;Switching entirely to CMA would triple our city\'s winter maintenance budget overnight. Taxpayers cannot absorb that shock, so reducing salt quantities through pre-wetting brine sprays is far more realistic than banning rock salt.&rdquo;</p>' +
          "</div>" +
          '<div class="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1">' +
            '<p class="text-xs font-extrabold text-slate-900">Prof. Kenji Sato</p>' +
            '<p class="text-slate-700 text-sm leading-relaxed">&ldquo;Long-term lifecycle audits back Hannah\'s proposal. Repairing salt-shattered bridge concrete and masonry costs five times more than investing early in CMA along vulnerable historic corridors.&rdquo;</p>' +
          "</div>" +
          '<div class="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1">' +
            '<p class="text-xs font-extrabold text-slate-900">Nadia Kowalski</p>' +
            '<p class="text-slate-700 text-sm leading-relaxed">&ldquo;Honestly, my neighborhood bus route was canceled twice last January because two buses had flat tires near the stadium. City hall should buy better snow tires for public transit first.&rdquo;</p>' +
          "</div>" +
          '<div class="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1">' +
            '<p class="text-xs font-extrabold text-slate-900">Elena Rossi</p>' +
            '<p class="text-slate-700 text-sm leading-relaxed">&ldquo;Like cutting corners on a leaking roof until the ceiling collapses, relying on cheap rock salt near old stonework merely postpones massive structural bills. Replacing <strong>it</strong> with non-corrosive alternatives on heritage bridges is essential.&rdquo;</p>' +
          "</div>" +
          '<div class="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-1">' +
            '<p class="text-xs font-extrabold text-slate-900">David Okafor</p>' +
            '<p class="text-slate-700 text-sm leading-relaxed">&ldquo;Heated pavements consume immense electricity during peak winter demand, increasing power-grid strain. Better drainage design paired with targeted rock-salt limits makes more sense than full replacement.&rdquo;</p>' +
          "</div>" +
        "</div>" +
      "</div>"
  };

  /* ==========================================================================
     BANK SOAL W1_LBE — 30 BUTIR LENGKAP (6 SOAL x 5 LEVEL)
  ========================================================================== */
  window.LATIHAN_BANK["W1_LBE"] = {
    week_id: "W1",
    subtes: "LBE",
    subtes_name: "Literasi Bahasa Inggris",
    levels: {
      /* ======================================================================
         LEVEL 1 — FONDASI CEFR A2–B1 (No. 1 s.d. No. 6)
      ====================================================================== */
      1: [
        // No. 1 -> W1-LBE-L1-01
        {
          item_id: "W1-LBE-L1-01",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Main Idea & Author's Primary Purpose",
          format: "PG_5",
          t_min: 10,
          t_soft: 55,
          shuffle: true,
          passage_id: "W1-LBE-L1-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml: "<p>What does the passage mainly discuss?</p>",
              options: [
                { id: "OPT_A", html: "The invention of salt mining in the twentieth century." },
                { id: "OPT_B", html: "How refrigerators slow down bacterial growth to keep food fresh longer." },
                { id: "OPT_C", html: "Why cooked leftovers taste better than fresh vegetables." },
                { id: "OPT_D", html: "The best way to clean a warm kitchen every morning." },
                { id: "OPT_E", html: "Why electric refrigerators completely destroy all living bacteria." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  "<li>Baca kalimat pembuka paragraf 1 &amp; 2: P1 bahas makanan cepat basi karena bakteri di suhu hangat, P2 bahas kulkas modern mendinginkan suhu agar pertumbuhan bakteri melambat.</li>" +
                  '<li>Buang pengecoh ekstrem: klaim "completely destroy all living bacteria" salah karena teks justru bilang <span class="text-red-600 font-bold">&ldquo;does not actually kill most food bacteria&rdquo;</span>.</li>' +
                  '<li>Jadi ide pokok utuhnya adalah <span class="text-red-600 font-bold">How refrigerators slow down bacterial growth to keep food fresh longer</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 2 -> W1-LBE-L1-02
        {
          item_id: "W1-LBE-L1-02",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Detailed Information & Paraphrase Verification",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W1-LBE-L1-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>According to the passage, why should food inside a refrigerator still be kept in sealed containers?</p>",
              options: [
                { id: "OPT_A", html: "To make the refrigerator temperature drop below 0&deg;C." },
                { id: "OPT_B", html: "To add extra salt to cooked leftovers automatically." },
                { id: "OPT_C", html: "To prevent bacteria in the air from easily landing on the food." },
                { id: "OPT_D", html: "To kill all bacteria inside the food within a few hours." },
                { id: "OPT_E", html: "To reduce the amount of electricity used by the refrigerator." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari kata kunci <span class="text-red-600 font-bold">&ldquo;sealed containers&rdquo;</span> di kalimat paling akhir paragraf 2.</li>' +
                  '<li>Bukti teks langsung: <span class="text-red-600 font-bold">&ldquo;so bacteria from the air cannot land on it easily&rdquo;</span>.</li>' +
                  '<li>Parafrasa yang persis sama adalah <span class="text-red-600 font-bold">To prevent bacteria in the air from easily landing on the food</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 3 -> W1-LBE-L1-03
        {
          item_id: "W1-LBE-L1-03",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Pronoun & Phrase Reference",
          format: "PG_5",
          t_min: 10,
          t_soft: 45,
          shuffle: true,
          passage_id: "W1-LBE-L1-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>The word <strong>&ldquo;it&rdquo;</strong> in paragraph 2 (<em>&ldquo;...but it slows their growth&rdquo;</em>) refers to ...</p>',
              options: [
                { id: "OPT_A", html: "cold air" },
                { id: "OPT_B", html: "a modern refrigerator" },
                { id: "OPT_C", html: "food bacteria" },
                { id: "OPT_D", html: "a warm kitchen" },
                { id: "OPT_E", html: "room temperature" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek kalimat utuhnya di paragraf 2: <em>&ldquo;<span class="text-red-600 font-bold">Cold air</span> does not actually kill most food bacteria, but <span class="text-red-600 font-bold">it</span> slows their growth dramatically.&rdquo;</em></li>' +
                  '<li>Kata ganti subjek tunggal &ldquo;it&rdquo; pada klausa kedua merujuk langsung ke subjek klausa pertamanya, yaitu <span class="text-red-600 font-bold">cold air</span>.</li>' +
                  '<li>Awas jebakan: &ldquo;bacteria&rdquo; itu jamak (kata gantinya &ldquo;their&rdquo;), bukan &ldquo;it&rdquo;.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 4 -> W1-LBE-L1-04
        {
          item_id: "W1-LBE-L1-04",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Detailed Information & Paraphrase Verification",
          format: "PG_5",
          t_min: 10,
          t_soft: 50,
          shuffle: true,
          passage_id: "W1-LBE-L1-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>According to the passage, what happens right after salty ocean water enters stone pores and the sun evaporates the water?</p>",
              options: [
                { id: "OPT_A", html: "The cliff walls immediately turn into soft wood." },
                { id: "OPT_B", html: "Solid salt crystals remain inside the tiny spaces of the rock." },
                { id: "OPT_C", html: "Heavy waves stop crashing against the rocky shore." },
                { id: "OPT_D", html: "All cracks on the cliff surface disappear permanently." },
                { id: "OPT_E", html: "The stone becomes completely waterproof against sea spray." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari kata kunci <span class="text-red-600 font-bold">&ldquo;evaporates&rdquo;</span> di kalimat pertama paragraf 2.</li>' +
                  '<li>Bukti teks langsung: <span class="text-red-600 font-bold">&ldquo;leaving solid salt crystals behind inside those tiny spaces&rdquo;</span>.</li>' +
                  '<li>Maka jawabannya adalah <span class="text-red-600 font-bold">Solid salt crystals remain inside the tiny spaces of the rock</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 5 -> W1-LBE-L1-05
        {
          item_id: "W1-LBE-L1-05",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Inference & Implied Information",
          format: "PG_5",
          t_min: 10,
          t_soft: 55,
          shuffle: true,
          passage_id: "W1-LBE-L1-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 17)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>What can be inferred from the passage about rocky cliffs located in areas with both frequent sea spray and sunny weather?</p>",
              options: [
                { id: "OPT_A", html: "They are completely protected from any kind of rock damage." },
                { id: "OPT_B", html: "They experience faster salt-crystal weathering than dry inland rocks far from the sea." },
                { id: "OPT_C", html: "They never develop small holes or cracks on their surfaces." },
                { id: "OPT_D", html: "They contain no tiny pores where water can enter." },
                { id: "OPT_E", html: "They are damaged only during rainy nights without waves." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Sambungkan dua syarat utama pelapukan garam di teks: butuh cipratan air laut (<span class="text-red-600 font-bold">sea spray</span>) + sinar matahari (<span class="text-red-600 font-bold">sun</span>) untuk penguapan.</li>' +
                  '<li>Simpulan logisnya: tebing pantai yang sering terkena keduanya bakal mengalami pelapukan kristal garam lebih cepat daripada batuan daratan jauh dari laut (<span class="text-red-600 font-bold">They experience faster salt-crystal weathering than dry inland rocks far from the sea</span>).</li>' +
                  "<li>Keempat opsi lainnya bertentangan langsung dengan isi teks.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 6 -> W1-LBE-L1-06
        {
          item_id: "W1-LBE-L1-06",
          level: 1,
          topik: "Reading Comprehension",
          subtopik: "Author's Rhetorical Purpose & Text Organization",
          format: "PG_5",
          t_min: 10,
          t_soft: 55,
          shuffle: true,
          passage_id: "W1-LBE-L1-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 14 & No. 15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>Why does the author compare expanding salt crystals to <em>&ldquo;a small wedge pushed into wood&rdquo;</em> in paragraph 2?</p>',
              options: [
                { id: "OPT_A", html: "To show that coastal cliffs are mostly made of buried tree trunks." },
                { id: "OPT_B", html: "To help readers visualize how growing crystals push rock apart from the inside." },
                { id: "OPT_C", html: "To argue that wooden tools should be used to repair cracked cliffs." },
                { id: "OPT_D", html: "To explain why sunlight damages wood faster than it damages stone." },
                { id: "OPT_E", html: "To prove that ocean waves are weaker than small pieces of wood." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Trik soal analogi (<em>&ldquo;Just like...&rdquo;</em>): penulis membandingkan proses mikroskopis dengan benda sehari-hari agar pembaca <span class="text-red-600 font-bold">mudah membayangkan cara kerjanya</span>.</li>' +
                  "<li>Baji (<em>wedge</em>) yang didorong ke kayu menekan dari dalam sampai terbelah&mdash;persis seperti kristal garam yang membesar dan memecah serpihan batu dari dalam.</li>" +
                  '<li>Jadi tujuan penulis adalah <span class="text-red-600 font-bold">To help readers visualize how growing crystals push rock apart from the inside</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ],

      /* ======================================================================
         LEVEL 2 — PENGUATAN CEFR B1 (No. 7 s.d. No. 12)
      ====================================================================== */
      2: [
        // No. 7 -> W1-LBE-L2-01
        {
          item_id: "W1-LBE-L2-01",
          level: 2,
          topik: "Reading Comprehension",
          subtopik: "Main Idea & Author's Primary Purpose",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W1-LBE-L2-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml: "<p>What is the main topic of the passage?</p>",
              options: [
                { id: "OPT_A", html: "How midwives in Vienna trained doctors to perform autopsies." },
                { id: "OPT_B", html: "Semmelweis's discovery that handwashing drastically reduced deadly hospital infections." },
                { id: "OPT_C", html: "Why chlorinated lime became the most expensive medicine in Europe." },
                { id: "OPT_D", html: "The complete history of microscopic bacteria in Hungary." },
                { id: "OPT_E", html: "How senior physicians in Vienna helped spread Semmelweis's handwashing rule." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Gabungkan alur P1 dan P2: P1 bahas tingginya kematian di Klinik 1 vs Klinik 2, P2 bahas Semmelweis menemukan <span class="text-red-600 font-bold">cuci tangan larutan kapur klorin menurunkan kematian drastis ($10\\% \\rightarrow \\lt 2\\%$)</span>.</li>' +
                  '<li>Cek jebakan: dokter senior justru <span class="text-red-600 font-bold">menolak (rejected)</span> temuannya, bukan membantu menyebarkannya.</li>' +
                  '<li>Jawaban paling merangkum seluruh teks adalah <span class="text-red-600 font-bold">Semmelweis\'s discovery that handwashing drastically reduced deadly hospital infections</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 8 -> W1-LBE-L2-02
        {
          item_id: "W1-LBE-L2-02",
          level: 2,
          topik: "Reading Comprehension",
          subtopik: "Inference & Implied Information",
          format: "PG_5",
          t_min: 10,
          t_soft: 70,
          shuffle: true,
          passage_id: "W1-LBE-L2-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>It can be inferred from paragraph 2 that Semmelweis introduced the chlorinated lime handwashing rule in order to ...</p>",
              options: [
                { id: "OPT_A", html: "prove that midwives in Clinic Two were less skilled than medical students." },
                { id: "OPT_B", html: "test his hypothesis that invisible particles on doctors' hands caused childbed fever." },
                { id: "OPT_C", html: "delay the opening of new maternity clinics in Vienna." },
                { id: "OPT_D", html: "stop all medical students from studying human anatomy forever." },
                { id: "OPT_E", html: "demonstrate that bacteria could be seen easily without a microscope." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek urutan sebab-akibat di paragraf 2: Semmelweis menduga ada <span class="text-red-600 font-bold">&ldquo;invisible cadaverous particles&rdquo;</span> di tangan dokter $\\rightarrow$ lalu tahun 1847 ia mewajibkan cuci tangan larutan kapur klorin.</li>' +
                  '<li>Artinya aturan itu dipakai untuk <span class="text-red-600 font-bold">menguji hipotesisnya</span> apakah membersihkan partikel tak kasat mata di tangan dokter dapat menekan demam nifas (<em>test his hypothesis that invisible particles on doctors\' hands caused childbed fever</em>).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 9 -> W1-LBE-L2-03
        {
          item_id: "W1-LBE-L2-03",
          level: 2,
          topik: "Reading Comprehension",
          subtopik: "Pronoun & Phrase Reference",
          format: "PG_5",
          t_min: 10,
          t_soft: 55,
          shuffle: true,
          passage_id: "W1-LBE-L2-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>The word <strong>&ldquo;they&rdquo;</strong> in the final sentence of paragraph 2 refers to ...</p>',
              options: [
                { id: "OPT_A", html: "invisible particles" },
                { id: "OPT_B", html: "midwives" },
                { id: "OPT_C", html: "his findings" },
                { id: "OPT_D", html: "many senior physicians" },
                { id: "OPT_E", html: "patients" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Baca kalimat terakhir P2: <em>&ldquo;Sadly, <span class="text-red-600 font-bold">many senior physicians</span> rejected his findings because <span class="text-red-600 font-bold">they</span> felt offended...&rdquo;</em></li>' +
                  '<li>Siapa yang bisa merasa tersinggung (<em>felt offended</em>)? Pasti manusia yang menjadi subjek kalimat itu, yakni <span class="text-red-600 font-bold">many senior physicians</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 10 -> W1-LBE-L2-04 (PGK_TABEL Correct / Incorrect)
        {
          item_id: "W1-LBE-L2-04",
          level: 2,
          topik: "Reading Comprehension",
          subtopik: "Detailed Information & Paraphrase Verification",
          format: "PGK_TABEL",
          t_min: 14,
          t_soft: 85,
          shuffle: true,
          passage_id: "W1-LBE-L2-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Determine whether each statement below is <strong>CORRECT</strong> or <strong>INCORRECT</strong> based on the passage!</p>",
              colLabels: ["Correct", "Incorrect"],
              colCodes: ["C", "I"],
              rows: [
                {
                  id: "R1",
                  html: "Heavy trucks are the only factor responsible for forming potholes on mountain highways."
                },
                {
                  id: "R2",
                  html: "Water increases in volume by approximately 9 percent when it freezes into ice."
                },
                {
                  id: "R3",
                  html: "Most substances expand in volume when they cool down, just like freezing water does."
                },
                {
                  id: "R4",
                  html: "Repeated cycles of freezing and melting gradually weaken asphalt until passing tires break it apart."
                }
              ],
              ansB64: _e("1I-2C-3I-4C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Incorrect</span>):</strong> Awas kata ekstrem &ldquo;only&rdquo;! Penyebab utamanya justru <em>freeze-thaw weathering</em>.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Correct</span>):</strong> Sesuai teks persis: &ldquo;expands by roughly 9 percent in volume upon freezing&rdquo;.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Incorrect</span>):</strong> Terbalik dengan teks! Teks menulis &ldquo;Unlike most substances that shrink when cooled&rdquo; (kebanyakan zat justru menyusut, bukan memuai).</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Correct</span>):</strong> Sesuai kalimat terakhir P2 tentang siklus beku-cair berulang yang merapuhkan aspal.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 11 -> W1-LBE-L2-05
        {
          item_id: "W1-LBE-L2-05",
          level: 2,
          topik: "Reading Comprehension",
          subtopik: "Author's Rhetorical Purpose & Text Organization",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W1-LBE-L2-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>Why does the author include the sentence <em>&ldquo;Besides freeze-thaw pressure, road crews also spread de-icing salt during winter storms, which corrodes steel bars inside concrete bridges&rdquo;</em> in paragraph 2?</p>',
              options: [
                { id: "OPT_A", html: "To argue that freeze-thaw weathering never happens on concrete bridges." },
                { id: "OPT_B", html: "To introduce an additional winter factor that damages road infrastructure alongside freeze-thaw cycles." },
                { id: "OPT_C", html: "To prove that road crews should stop plowing snow from mountain highways." },
                { id: "OPT_D", html: "To deny that heavy trucks play any role in wearing down asphalt." },
                { id: "OPT_E", html: "To explain why water shrinks when mixed with de-icing salt." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Perhatikan kata pembuka kalimatnya: <span class="text-red-600 font-bold">&ldquo;Besides freeze-thaw pressure, ...also...&rdquo;</span> (= Selain tekanan beku-cair, ...juga...).</li>' +
                  '<li>Penanda &ldquo;Besides...also&rdquo; selalu dipakai penulis untuk <span class="text-red-600 font-bold">menambahkan faktor lain</span> di samping faktor utama yang baru dijelaskan.</li>' +
                  '<li>Pilihan yang tepat adalah <span class="text-red-600 font-bold">To introduce an additional winter factor that damages road infrastructure alongside freeze-thaw cycles</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 12 -> W1-LBE-L2-06
        {
          item_id: "W1-LBE-L2-06",
          level: 2,
          topik: "Reading Comprehension",
          subtopik: "Inference & Implied Information",
          format: "PG_5",
          t_min: 10,
          t_soft: 65,
          shuffle: true,
          passage_id: "W1-LBE-L2-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 17)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Which of the following can be inferred about highways located in tropical lowland cities where temperatures stay above 20&deg;C all year?</p>",
              options: [
                { id: "OPT_A", html: "They suffer more severe freeze-thaw potholes than mountain highways." },
                { id: "OPT_B", html: "They are unlikely to experience potholes caused by freeze-thaw weathering." },
                { id: "OPT_C", html: "They require large amounts of de-icing salt during rainy afternoons." },
                { id: "OPT_D", html: "Their asphalt cracks expand by 9 percent every night." },
                { id: "OPT_E", html: "Heavy trucks cannot damage asphalt in tropical climates." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek syarat terjadinya <em>freeze-thaw weathering</em> di teks: suhu harus <span class="text-red-600 font-bold">turun di bawah 0&deg;C</span> agar air membeku.</li>' +
                  '<li>Jika kota tropis suhunya selalu di atas 20&deg;C sepanjang tahun, air tidak akan pernah membeku $\\rightarrow$ maka <span class="text-red-600 font-bold">They are unlikely to experience potholes caused by freeze-thaw weathering</span>.</li>' +
                  "<li>Hati-hati jebakan: truk berat tetap bisa merusak aspal di daerah tropis, hanya faktor es yang tidak ada.</li>" +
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
        // No. 13 -> W1-LBE-L3-01
        {
          item_id: "W1-LBE-L3-01",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Main Idea & Author's Primary Purpose",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W1-LBE-L3-A",
          source_label: "TO-1 Prosus Inten (LBE No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml: "<p>What does the passage mainly discuss?</p>",
              options: [
                { id: "OPT_A", html: "Pasteur's influence on the development of the microscope." },
                { id: "OPT_B", html: "The origin of the theory of spontaneous generation." },
                { id: "OPT_C", html: "The diminutive effects of pasteurization on food." },
                { id: "OPT_D", html: "Pasteur's argument against the theory of spontaneous generation." },
                { id: "OPT_E", html: "Pasteur's proposition to validate the theory of spontaneous generation." }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek porsi terbesar teks (P2 &amp; P3): diawali kalimat <span class="text-red-600 font-bold">&ldquo;The most powerful opponent of the theory of spontaneous generation was...Louis Pasteur&rdquo;</span>, diikuti dua eksperimennya (filter <em>guncotton</em> &amp; labu leher angsa).</li>' +
                  '<li>Awas jebakan kata mirip: <em>validate</em> (membenarkan) itu kebalikan dari <span class="text-red-600 font-bold">against (menolak/membantah)</span>!</li>' +
                  '<li>Jadi topik utamanya adalah <span class="text-red-600 font-bold">Pasteur\'s argument against the theory of spontaneous generation</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 14 -> W1-LBE-L3-02
        {
          item_id: "W1-LBE-L3-02",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Inference & Implied Information",
          format: "PG_5",
          t_min: 12,
          t_soft: 80,
          shuffle: true,
          passage_id: "W1-LBE-L3-A",
          source_label: "TO-1 Prosus Inten (LBE No. 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>It can be inferred from paragraph 3 that Pasteur employed a swan-necked flask to ...</p>",
              options: [
                { id: "OPT_A", html: "store sterilized liquids for use in future experiments" },
                { id: "OPT_B", html: "prevent heat from building up in a solution" },
                { id: "OPT_C", html: "disprove a criticism of his conclusions" },
                { id: "OPT_D", html: "estimate the number of organisms in a litre of air" },
                { id: "OPT_E", html: "count the number of bacteria in a chemical reaction" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Baca kalimat tepat sebelum <em>swan-necked flask</em> di P3: pendukung generasi spontan <span class="text-red-600 font-bold">mengkritik percobaan labu tertutup Pasteur</span> karena menganggap udara segar terhalang masuk.</li>' +
                  "<li>Pasteur langsung menjawab dengan membuat labu leher angsa agar udara segar tetap bisa masuk, namun mikroba tersangkut di lekukan leher&mdash;dan larutan tetap tidak membusuk!</li>" +
                  '<li>Artinya labu leher angsa dipakai untuk <span class="text-red-600 font-bold">disprove a criticism of his conclusions</span> (membantah kritik terhadap kesimpulannya).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 15 -> W1-LBE-L3-03
        {
          item_id: "W1-LBE-L3-03",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Pronoun & Phrase Reference",
          format: "PG_5",
          t_min: 12,
          t_soft: 65,
          shuffle: true,
          passage_id: "W1-LBE-L3-A",
          source_label: "TO-1 Prosus Inten (LBE No. 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>The word <strong>&ldquo;it&rdquo;</strong> in paragraph 3 (<em>&ldquo;...contaminating it&rdquo;</em>) refers to ...</p>',
              options: [
                { id: "OPT_A", html: "a nutrient solution" },
                { id: "OPT_B", html: "a boiling" },
                { id: "OPT_C", html: "spontaneous generation" },
                { id: "OPT_D", html: "air" },
                { id: "OPT_E", html: "a glass flask" }
              ],
              ansB64: _e("OPT_A"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Baca kalimat pertama P3: <em>&ldquo;if <span class="text-red-600 font-bold">a nutrient solution</span> was sealed in a glass flask and heated to boiling to destroy all the living organisms contaminating <span class="text-red-600 font-bold">it</span>, it never putrefied.&rdquo;</em></li>' +
                  '<li>Cek logika benda: apa yang &ldquo;terkontaminasi mikroba&rdquo; sekaligus &ldquo;bisa membusuk (putrefied)&rdquo;? Pasti larutannya (<span class="text-red-600 font-bold">a nutrient solution</span>), bukan botol kacanya!</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 16 -> W1-LBE-L3-04
        {
          item_id: "W1-LBE-L3-04",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Detailed Information & Paraphrase Verification",
          format: "PG_5",
          t_min: 12,
          t_soft: 80,
          shuffle: true,
          passage_id: "W1-LBE-L3-B",
          source_label: "TO-1 Prosus Inten (LBE No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>According to the passage, which of the following is true about the effects of salts on rocks?</p>",
              options: [
                { id: "OPT_A", html: "Only two types of salts cause prying and wedging." },
                { id: "OPT_B", html: "Salts usually cause damage only in combination with ice." },
                { id: "OPT_C", html: "A variety of salts in all kinds of environments can cause weathering." },
                { id: "OPT_D", html: "Salt damage at the seashore is more severe than salt damage in Death Valley." },
                { id: "OPT_E", html: "The valley is primarily known as a seaside tourist resort." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lompat langsung ke paragraf 3: teks menyebut <span class="text-red-600 font-bold">&ldquo;Weathering by a variety of salts...is a worldwide phenomenon. Not restricted to arid regions&rdquo;</span> (terjadi di pantai, Antartika, hingga gurun Australia &amp; Asia Tengah).</li>' +
                  '<li>Singkirkan opsi dengan kata jebakan &ldquo;Only&rdquo; serta perbandingan fiktif (pantai vs Death Valley tidak pernah dibandingkan tingkat keparahannya).</li>' +
                  '<li>Jadi jawaban yang persis sesuai teks adalah <span class="text-red-600 font-bold">A variety of salts in all kinds of environments can cause weathering</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 17 -> W1-LBE-L3-05
        {
          item_id: "W1-LBE-L3-05",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Author's Rhetorical Purpose & Text Organization",
          format: "PG_5",
          t_min: 12,
          t_soft: 80,
          shuffle: true,
          passage_id: "W1-LBE-L3-B",
          source_label: "TO-1 Prosus Inten (LBE No. 15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>In paragraph 2, the author mentions the sentence <em>&ldquo;Besides crystal growth, the expansion of halite crystals (the same as everyday table salt) by heating and of sulphates and similar salts by hydration can contribute additional stresses that lead to rocks cracking&rdquo;</em> in order to ...</p>',
              options: [
                { id: "OPT_A", html: "present an alternative theory about crystal growth" },
                { id: "OPT_B", html: "explain how some rocks are not affected by salt" },
                { id: "OPT_C", html: "weaken the explanation of crystal prying and wedging" },
                { id: "OPT_D", html: "present a way in addition to crystal growth that damages rocks" },
                { id: "OPT_E", html: "reiterate the role of crystal growth as the sole factor causing damage to rocks" }
              ],
              ansB64: _e("OPT_D"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Kunci emas ada di 3 kata pertama: <span class="text-red-600 font-bold">&ldquo;Besides crystal growth...&rdquo;</span> + <span class="text-red-600 font-bold">&ldquo;contribute additional stresses&rdquo;</span>.</li>' +
                  "<li>Artinya penulis sedang menambahkan mekanisme tambahan di luar pertumbuhan kristal (yaitu pemuaian halit oleh panas &amp; hidrasi sulfat) yang juga ikut meretakkan batuan.</li>" +
                  '<li>Jebakan <em>sole factor</em> (faktor tunggal) salah. Jawaban tepat: <span class="text-red-600 font-bold">present a way in addition to crystal growth that damages rocks</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 18 -> W1-LBE-L3-06
        {
          item_id: "W1-LBE-L3-06",
          level: 3,
          topik: "Reading Comprehension",
          subtopik: "Inference & Implied Information",
          format: "PG_5",
          t_min: 12,
          t_soft: 80,
          shuffle: true,
          passage_id: "W1-LBE-L3-B",
          source_label: "TO-1 Prosus Inten (LBE No. 17)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Which of the following can be inferred from the passage about rocks that are found in areas where ice is common?</p>",
              options: [
                { id: "OPT_A", html: "They are protected from weathering." },
                { id: "OPT_B", html: "They do not allow capillary action of water." },
                { id: "OPT_C", html: "They show similar kinds of damage as rocks in Death Valley." },
                { id: "OPT_D", html: "They contain more carbonates than sulphates." },
                { id: "OPT_E", html: "They contain more sulphates than carbonates." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cari kata kunci <span class="text-red-600 font-bold">&ldquo;ordinary ice&rdquo;</span> di kalimat pertama paragraf 3: <em>&ldquo;...also cause prying and wedging, <span class="text-red-600 font-bold">as does ordinary ice</span>.&rdquo;</em></li>' +
                  "<li>Frasa &ldquo;as does ordinary ice&rdquo; berarti es biasa juga memicu mekanisme <em>prying and wedging</em> yang sama seperti garam di Death Valley.</li>" +
                  '<li>Maka batuan di daerah bersalju/es mengalami jenis kerusakan serupa: <span class="text-red-600 font-bold">They show similar kinds of damage as rocks in Death Valley</span>.</li>' +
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
        // No. 19 -> W1-LBE-L4-01
        {
          item_id: "W1-LBE-L4-01",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Main Idea & Author's Primary Purpose",
          format: "PG_5",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "W1-LBE-L4-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 4)",
          has_variants: false,
          variants: {
            A: {
              promptHtml: "<p>What is the author's primary purpose in writing this passage?</p>",
              options: [
                { id: "OPT_A", html: "To celebrate the financial profitability of developing new classes of antibiotics." },
                { id: "OPT_B", html: "To explain what drives antimicrobial resistance and warn of the urgent need for stricter antibiotic stewardship." },
                { id: "OPT_C", html: "To argue that penicillin has never been effective against bacterial infections since the 1940s." },
                { id: "OPT_D", html: "To prove that viral infections like the common cold should be treated with stronger antibiotics." },
                { id: "OPT_E", html: "To recommend that patients immediately stop taking antibiotics once their fever disappears." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lihat kerangka teks: P1 jelaskan definisi &amp; ancaman AMR $\\rightarrow$ P2 rincikan penyebabnya (salah pakai obat, berhenti minum di tengah jalan, peternakan $70\\%$, investasi farmasi seret) $\\rightarrow$ ditutup peringatan <span class="text-red-600 font-bold">&ldquo;Without strict stewardship...&rdquo;</span>.</li>' +
                  "<li>Keempat opsi pengecoh semuanya membalik fakta teks.</li>" +
                  '<li>Maka tujuan utama penulis adalah <span class="text-red-600 font-bold">To explain what drives antimicrobial resistance and warn of the urgent need for stricter antibiotic stewardship</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 20 -> W1-LBE-L4-02 (PGK_TABEL Correct / Incorrect)
        {
          item_id: "W1-LBE-L4-02",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Detailed Information & Paraphrase Verification",
          format: "PGK_TABEL",
          t_min: 14,
          t_soft: 100,
          shuffle: true,
          passage_id: "W1-LBE-L4-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Evaluate whether each statement below is <strong>CORRECT</strong> or <strong>INCORRECT</strong> according to the passage!</p>",
              colLabels: ["Correct", "Incorrect"],
              colCodes: ["C", "I"],
              rows: [
                {
                  id: "R1",
                  html: "Antimicrobial resistance occurs because human cells gradually build immunity against antibiotic pills."
                },
                {
                  id: "R2",
                  html: "Stopping an antibiotic prescription early allows the toughest remaining bacteria to survive and reproduce."
                },
                {
                  id: "R3",
                  html: "The majority of global antibiotic sales are used in industrial livestock farming rather than human hospitals."
                },
                {
                  id: "R4",
                  html: "Pharmaceutical companies invest heavily in new antibiotics because they generate much higher profits than chronic-disease drugs."
                }
              ],
              ansB64: _e("1I-2C-3C-4I"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Incorrect</span>):</strong> P1 tegas membantah: &ldquo;not the human body that becomes resistant; rather, the bacteria themselves&rdquo;.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Correct</span>):</strong> Sesuai P2: berhenti minum obat terlalu cepat membiarkan &ldquo;hardiest surviving bacteria free to multiply&rdquo;.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Correct</span>):</strong> Peternakan menyedot $\\approx 70\\%$ (mayoritas) penjualan antibiotik dunia.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Incorrect</span>):</strong> Terbalik dengan teks! Antibiotik justru &ldquo;yields far lower profits&rdquo; sehingga investasi malah melambat.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 21 -> W1-LBE-L4-03
        {
          item_id: "W1-LBE-L4-03",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Inference & Implied Information",
          format: "PG_5",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "W1-LBE-L4-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 3 & No. 17)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>What can be inferred from the passage about efforts to curb antimicrobial resistance if governments regulate only human hospitals?</p>",
              options: [
                { id: "OPT_A", html: "Antimicrobial resistance will be eliminated completely within one year." },
                { id: "OPT_B", html: "Such efforts will be insufficient because the largest share of antibiotic consumption occurs in livestock farming." },
                { id: "OPT_C", html: "Pharmaceutical companies will automatically double their budgets for antibiotic research." },
                { id: "OPT_D", html: "Patients will no longer catch viral illnesses such as the common cold." },
                { id: "OPT_E", html: "Routine surgeries will immediately become safer than they were in the 1940s." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Ambil dua petunjuk kunci dari P2: peternakan industri memakai <span class="text-red-600 font-bold">$\\approx 70\\%$ antibiotik global</span>, dan kalimat penutup menyebut butuh pengawasan ketat <span class="text-red-600 font-bold">&ldquo;in both hospitals and agriculture&rdquo;</span>.</li>' +
                  '<li>Artinya jika pemerintah hanya mengatur rumah sakit manusia saja, upaya itu tidak akan cukup karena porsi terbesar ($70\\%$) ada di peternakan (<span class="text-red-600 font-bold">Such efforts will be insufficient because the largest share of antibiotic consumption occurs in livestock farming</span>).</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 22 -> W1-LBE-L4-04
        {
          item_id: "W1-LBE-L4-04",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Pronoun & Phrase Reference",
          format: "PG_5",
          t_min: 12,
          t_soft: 75,
          shuffle: true,
          passage_id: "W1-LBE-L4-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>The phrase <strong>&ldquo;the process&rdquo;</strong> in paragraph 2 refers to ...</p>',
              options: [
                { id: "OPT_A", html: "the carving of rose-red sandstone cliffs two thousand years ago" },
                { id: "OPT_B", html: "the evaporation of moisture and accumulation of salt deposits inside stone pores" },
                { id: "OPT_C", html: "the application of synthetic water-repellent coatings by conservators" },
                { id: "OPT_D", html: "the occurrence of ancient earthquakes across Jordan" },
                { id: "OPT_E", html: "the removal of breathable lime plasters by preservation teams" }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Lihat kalimat persis sebelum frasa &ldquo;the process&rdquo; di awal P2: <span class="text-red-600 font-bold">&ldquo;evaporation leaves behind concentrated deposits of halite and gypsum inside the stone pores.&rdquo;</span></li>' +
                  "<li>Kalimat berikutnya langsung menyambung: selama siklus kering-basah berulang, proses penguapan &amp; penumpukan garam di pori batu itu menciptakan tekanan internal pemecah ukiran.</li>" +
                  '<li>Jadi jawabannya persis <span class="text-red-600 font-bold">the evaporation of moisture and accumulation of salt deposits inside stone pores</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 23 -> W1-LBE-L4-05
        {
          item_id: "W1-LBE-L4-05",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Author's Rhetorical Purpose & Text Organization",
          format: "PG_5",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "W1-LBE-L4-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Why does the author discuss the failure of synthetic water-repellent coatings in paragraph 2?</p>",
              options: [
                { id: "OPT_A", html: "To prove that ancient Nabataean builders originally used synthetic sealants on Petra." },
                { id: "OPT_B", html: "To illustrate why sealing the rock surface worsens salt damage and motivates the shift to breathable plasters." },
                { id: "OPT_C", html: "To argue that rainwater is more destructive to Petra than rising salty groundwater." },
                { id: "OPT_D", html: "To show that Petra's sandstone is completely non-porous and immune to moisture." },
                { id: "OPT_E", html: "To criticize modern preservation teams for refusing to block groundwater beneath the valley floor." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek alur paragraf 2: pelapis kedap air dicoba $\\rightarrow$ <span class="text-red-600 font-bold">gagal &amp; malah mempercepat kerusakan</span> (air garam terperangkap di balik lapisan hingga batu mengelupas) $\\rightarrow$ akibatnya tim beralih ke <span class="text-red-600 font-bold">plester kapur berpori (breathable)</span>.</li>' +
                  '<li>Jadi cerita kegagalan pelapis sintetis dipakai penulis untuk <span class="text-red-600 font-bold">illustrate why sealing the rock surface worsens salt damage and motivates the shift to breathable plasters</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 24 -> W1-LBE-L4-06
        {
          item_id: "W1-LBE-L4-06",
          level: 4,
          topik: "Reading Comprehension",
          subtopik: "Inference & Implied Information",
          format: "PG_5",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "W1-LBE-L4-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 3 & No. 17)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>What can be inferred from the passage about breathable sacrificial lime plasters?</p>",
              options: [
                { id: "OPT_A", html: "They permanently stop salty groundwater from rising through the valley floor." },
                { id: "OPT_B", html: "They need to be periodically replaced as they absorb salt damage instead of the sandstone." },
                { id: "OPT_C", html: "They trap moisture tightly behind the stone face just like synthetic sealants do." },
                { id: "OPT_D", html: "They are carved from rose-red sandstone imported from Death Valley." },
                { id: "OPT_E", html: "They eliminate the need to monitor Petra's monuments ever again." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pahami dua kata kunci di kalimat terakhir P2: <span class="text-red-600 font-bold">&ldquo;sacrificial&rdquo; (dikorbankan)</span> dan <span class="text-red-600 font-bold">&ldquo;a removable outer layer&rdquo; (lapisan luar yang bisa dilepas)</span>.</li>' +
                  '<li>Jika plester itu &ldquo;dikorbankan&rdquo; untuk menyerap garam lalu &ldquo;bisa dilepas&rdquo;, inferensi logisnya plester tersebut <span class="text-red-600 font-bold">need to be periodically replaced as they absorb salt damage instead of the sandstone</span>.</li>' +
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
        // No. 25 -> W1-LBE-L5-01 (PGK_TABEL Correct / Incorrect — Paired Texts)
        {
          item_id: "W1-LBE-L5-01",
          level: 5,
          topik: "Reading Comprehension",
          subtopik: "Detailed Information & Paraphrase Verification",
          format: "PGK_TABEL",
          t_min: 14,
          t_soft: 105,
          shuffle: true,
          passage_id: "W1-LBE-L5-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 4 & No. 16)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Determine whether each synthesis statement about <strong>Text 1</strong> and <strong>Text 2</strong> is <strong>CORRECT</strong> or <strong>INCORRECT</strong>!</p>",
              colLabels: ["Correct", "Incorrect"],
              colCodes: ["C", "I"],
              rows: [
                {
                  id: "R1",
                  html: "Text 2 agrees with the myth that irradiated food becomes dangerously radioactive after processing."
                },
                {
                  id: "R2",
                  html: "Both Text 1 and Text 2 acknowledge that irradiation can play a useful role for dry spices where thermal heat falls short."
                },
                {
                  id: "R3",
                  html: "Text 2 raises economic and governance concerns&mdash;such as corporate concentration and looser upstream hygiene&mdash;that Text 1 does not address."
                },
                {
                  id: "R4",
                  html: "Text 1 argues that thermal pasteurization should be banned immediately because it fails to destroy microbes in milk."
                }
              ],
              ansB64: _e("1I-2C-3C-4I"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li><strong>Pernyataan 1 (<span class="text-red-600 font-bold">Incorrect</span>):</strong> Text 2 sendiri menyebut radioaktivitas sebagai &ldquo;radioactivity myths&rdquo; (mitos), jadi tidak menyetujuinya.</li>' +
                  '<li><strong>Pernyataan 2 (<span class="text-red-600 font-bold">Correct</span>):</strong> Text 1 menyebut panas tidak bisa mensterilkan <em>dry spices</em>, dan Text 2 setuju iradiasi tetap cocok untuk <em>high-risk dry goods and spices</em>.</li>' +
                  '<li><strong>Pernyataan 3 (<span class="text-red-600 font-bold">Correct</span>):</strong> Text 2 menyoroti dominasi korporasi besar &amp; risiko melonggarnya kebersihan hulu&mdash;hal yang tidak disinggung Text 1.</li>' +
                  '<li><strong>Pernyataan 4 (<span class="text-red-600 font-bold">Incorrect</span>):</strong> Text 1 justru memuji pasteurisasi panas sebagai &ldquo;the gold standard&rdquo; untuk susu dan jus.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 26 -> W1-LBE-L5-02
        {
          item_id: "W1-LBE-L5-02",
          level: 5,
          topik: "Reading Comprehension",
          subtopik: "Inference & Implied Information",
          format: "PG_5",
          t_min: 12,
          t_soft: 90,
          shuffle: true,
          passage_id: "W1-LBE-L5-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 3)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Which policy approach would the author of <strong>Text 2</strong> most likely support?</p>",
              options: [
                { id: "OPT_A", html: "Replacing all farm hygiene inspections with mandatory irradiation of every fresh vegetable." },
                { id: "OPT_B", html: "Banning food irradiation globally, including for dry spices and herbs." },
                { id: "OPT_C", html: "Allowing targeted irradiation of high-risk dry spices while enforcing strict farm sanitation and transparent package labels." },
                { id: "OPT_D", html: "Removing irradiation labels from packages so consumers do not feel hesitant." },
                { id: "OPT_E", html: "Requiring small regional farms to build their own radiation facilities without subsidies." }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Langsung bidik kalimat penutup Text 2 (di situlah sikap final penulis muncul!): <span class="text-red-600 font-bold">&ldquo;narrowly targeted tool for high-risk dry goods and spices&rdquo;</span> + <span class="text-red-600 font-bold">&ldquo;rigorous farm sanitation&rdquo;</span> + <span class="text-red-600 font-bold">&ldquo;clear package labeling&rdquo;</span>.</li>' +
                  '<li>Gabungan ketiga syarat tersebut persis terangkum pada <span class="text-red-600 font-bold">Allowing targeted irradiation of high-risk dry spices while enforcing strict farm sanitation and transparent package labels</span>.</li>' +
                  "<li>Hati-hati jebakan ekstrem: penulis Text 2 tidak melarang total, melainkan membatasi pemakaiannya.</li>" +
                "</ol>"
              )
            }
          }
        },

        // No. 27 -> W1-LBE-L5-03
        {
          item_id: "W1-LBE-L5-03",
          level: 5,
          topik: "Reading Comprehension",
          subtopik: "Author's Rhetorical Purpose & Text Organization",
          format: "PG_5",
          t_min: 12,
          t_soft: 90,
          shuffle: true,
          passage_id: "W1-LBE-L5-A",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 9 & No. 15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>How is <strong>Text 2</strong> related to <strong>Text 1</strong> in terms of overall organization?</p>",
              options: [
                { id: "OPT_A", html: "Text 2 provides statistical proof that confirms every claim made in Text 1 without reservation." },
                { id: "OPT_B", html: "Text 2 shifts the discussion from the technical advantages of irradiation to its socioeconomic risks and policy limits." },
                { id: "OPT_C", html: "Text 2 recounts the nineteenth-century biography of Louis Pasteur mentioned briefly in Text 1." },
                { id: "OPT_D", html: "Text 2 refutes the World Health Organization's finding that irradiated food is non-radioactive." },
                { id: "OPT_E", html: "Text 2 discusses a completely unrelated topic about thermal power plants." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Bandingkan fokus kedua teks dalam 1 detik: <span class="text-red-600 font-bold">Text 1 = keunggulan teknis iradiasi dingin</span> (jaga rasa/vitamin, tekan pembusukan $30\\%$); <span class="text-red-600 font-bold">Text 2 = risiko sosial-ekonomi &amp; batas kebijakan</span> (modal besar, monopoli korporasi, kebersihan hulu, wajib label).</li>' +
                  '<li>Hubungan pergeseran fokus ini paling tepat digambarkan oleh <span class="text-red-600 font-bold">Text 2 shifts the discussion from the technical advantages of irradiation to its socioeconomic risks and policy limits</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 28 -> W1-LBE-L5-04 (PGK_MULTI_2 — Choose TWO)
        {
          item_id: "W1-LBE-L5-04",
          level: 5,
          topik: "Reading Comprehension",
          subtopik: "Author's Rhetorical Purpose & Text Organization",
          format: "PGK_MULTI_2",
          t_min: 14,
          t_soft: 100,
          shuffle: true,
          passage_id: "W1-LBE-L5-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 15 & Format SNBT Thread)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                "<p>Choose <strong>TWO</strong> commenters in the forum discussion whose statements <strong>SUPPORT</strong> Dr. Hannah Lindqvist's proposal to replace rock salt on heritage corridors!</p>",
              options: [
                { id: "P1", html: "Tomas Herrera" },
                { id: "P2", html: "Prof. Kenji Sato" },
                { id: "P3", html: "Nadia Kowalski" },
                { id: "P4", html: "Elena Rossi" },
                { id: "P5", html: "David Okafor" }
              ],
              ansB64: _e("P2+P4"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Cek sikap pemantik (Dr. Hannah): <span class="text-red-600 font-bold">ganti garam batu (rock salt) dengan CMA / aspal berpemanas</span> di jalur bersejarah.</li>' +
                  '<li>Cek cepat tiap komentator (Pro / Kontra / Nyasar): Tomas = Kontra (anggaran naik $3\\times$); <span class="text-red-600 font-bold">Prof. Kenji = PRO</span> (&ldquo;back Hannah\'s proposal&rdquo;); Nadia = Nyasar (bahas ban bus kempes); <span class="text-red-600 font-bold">Elena = PRO</span> (&ldquo;Replacing it...is essential&rdquo;); David = Kontra (listrik boros, menolak ganti penuh).</li>' +
                  '<li>Jadi dua pendukungnya adalah <span class="text-red-600 font-bold">Prof. Kenji Sato</span> dan <span class="text-red-600 font-bold">Elena Rossi</span>.</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 29 -> W1-LBE-L5-05
        {
          item_id: "W1-LBE-L5-05",
          level: 5,
          topik: "Reading Comprehension",
          subtopik: "Pronoun & Phrase Reference",
          format: "PG_5",
          t_min: 12,
          t_soft: 80,
          shuffle: true,
          passage_id: "W1-LBE-L5-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 1)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>In Elena Rossi\'s post, the word <strong>&ldquo;it&rdquo;</strong> (<em>&ldquo;Replacing it with non-corrosive alternatives...&rdquo;</em>) refers to ...</p>',
              options: [
                { id: "OPT_A", html: "a leaking roof" },
                { id: "OPT_B", html: "the ceiling" },
                { id: "OPT_C", html: "cheap rock salt" },
                { id: "OPT_D", html: "old stonework" },
                { id: "OPT_E", html: "structural bills" }
              ],
              ansB64: _e("OPT_C"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Baca dua kalimat Elena secara utuh: <em>&ldquo;relying on <span class="text-red-600 font-bold">cheap rock salt</span> near old stonework merely postpones massive structural bills. Replacing <span class="text-red-600 font-bold">it</span> with non-corrosive alternatives...&rdquo;</em></li>' +
                  '<li>Uji kecocokan makna: benda apa yang bersifat korosif sehingga perlu diganti dengan &ldquo;alternatif non-korosif&rdquo;? Jelas <span class="text-red-600 font-bold">cheap rock salt</span>, bukan atap bocor atau tagihan!</li>' +
                "</ol>"
              )
            }
          }
        },

        // No. 30 -> W1-LBE-L5-06
        {
          item_id: "W1-LBE-L5-06",
          level: 5,
          topik: "Reading Comprehension",
          subtopik: "Author's Rhetorical Purpose & Text Organization",
          format: "PG_5",
          t_min: 12,
          t_soft: 85,
          shuffle: true,
          passage_id: "W1-LBE-L5-B",
          source_label: "Pengembangan dari TO-1 Prosus Inten (LBE No. 14 & No. 15)",
          has_variants: false,
          variants: {
            A: {
              promptHtml:
                '<p>Why does Elena Rossi begin her response with the comparison <em>&ldquo;Like cutting corners on a leaking roof until the ceiling collapses&rdquo;</em>?</p>',
              options: [
                { id: "OPT_A", html: "To argue that heritage bridges require wooden roofs to stay dry during winter snowstorms." },
                { id: "OPT_B", html: "To illustrate that saving small amounts upfront with rock salt ultimately triggers far costlier structural damage later." },
                { id: "OPT_C", html: "To agree with Tomas Herrera that municipalities should protect taxpayers by keeping rock salt cheap." },
                { id: "OPT_D", html: "To prove that leaking roofs are a bigger problem for northern cities than corroded bridge decks." },
                { id: "OPT_E", html: "To show that non-corrosive alternatives like CMA are completely free of upfront costs." }
              ],
              ansB64: _e("OPT_B"),
              expB64: _e(
                '<ol class="list-decimal pl-5 space-y-1.5 text-sm">' +
                  '<li>Pahami idiom <span class="text-red-600 font-bold">&ldquo;cutting corners&rdquo;</span> (= berhemat asal-asalan/cari murah di awal) pada atap bocor sampai plafon ambruk.</li>' +
                  "<li>Sambungkan ke kelanjutan kalimatnya: memakai garam batu murah hanya menunda tagihan perbaikan struktur yang jauh lebih besar di belakang hari.</li>" +
                  '<li>Makna analogi tersebut persis tertuang pada <span class="text-red-600 font-bold">To illustrate that saving small amounts upfront with rock salt ultimately triggers far costlier structural damage later</span>.</li>' +
                "</ol>"
              )
            }
          }
        }
      ]
    }
  };
})();
// END_OF_QUESTIONS_W1_LBE_VERIFIED