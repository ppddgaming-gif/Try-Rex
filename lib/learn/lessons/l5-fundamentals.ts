import type { Lesson } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi Analisis Fundamental per Faktor" and "Materi GDP per
// Skenario" (Data Learn 101, Level 5). The fundamentals lesson is a summary:
// interest rates, inflation, the Fed and news already have their own
// lessons, which it links to rather than repeats. Rates carry the handout's
// date ("Desember 2026"). The dated charts are real H1 or D1 candles around
// the dates the handout names, captioned with the handout's own sentences.
// Left out: the release-volatility bars and the rate-differential chart,
// whose numbers the handouts don't print.

export const fundamentals: Lesson = {
  slug: "analisis-fundamental",
  level: 5,
  minutes: 9,
  title: tx("Dasar analisis fundamental: rangkuman per faktor", "Fundamental analysis basics: a summary by factor"),
  summary: tx(
    "Suku bunga, pernyataan bank sentral, inflasi, tenaga kerja, dan sentimen risiko: teorinya, contoh nyata yang sesuai dan berlawanan, dan seberapa sering teorinya benar.",
    "Interest rates, central-bank statements, inflation, jobs and risk sentiment: the theory, real examples for and against, and how often the theory held.",
  ),
  material: ["Materi Analisis Fundamental per Faktor"],
  blocks: [
    {
      kind: "p",
      text: tx(
        "Analisis fundamental mencari tahu mengapa mata uang bergerak, dengan melihat suku bunga, inflasi, tenaga kerja, pertumbuhan ekonomi, dan suasana pasar. Karena forex selalu berpasangan, yang dibandingkan adalah dua negara sekaligus.",
        "Fundamental analysis asks why currencies move, by looking at interest rates, inflation, jobs, growth and market mood. Because forex always comes in pairs, it compares two countries at once.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Pasar bergerak karena perubahan perkiraan, bukan karena berita baik atau buruk semata.", "Markets move on changes in expectations, not on good or bad news as such."),
        tx("Suku bunga adalah pusatnya. Data lain penting karena mengubah perkiraan suku bunga.", "Interest rates are at the centre. Other data matter because they change rate expectations."),
        tx("Dalam uji 2013–2026, saat The Fed menaikkan suku bunga, dolar hanya menguat di 9 dari 22 kejadian. Kenaikannya sering sudah diduga pasar.", "In a 2013–2026 test, when the Fed raised rates, the dollar strengthened on only 9 of 22 occasions. The hike was often already expected."),
        tx("Data yang jauh dari perkiraan menggerakkan dolar sesuai teori sekitar dua dari tiga kali.", "Data far from expectations moved the dollar as theory says about two times in three."),
        tx("Fundamental membantu menentukan arah dan risiko, bukan titik masuk yang tepat.", "Fundamentals help with direction and risk, not with exact entry points."),
      ],
    },
    {
      kind: "related",
      text: tx("Rangkuman ini tidak mengulang materi yang sudah ada. Untuk detailnya:", "This summary doesn't repeat what's covered elsewhere. For the details:"),
      slugs: ["suku-bunga", "inflasi-tenaga-kerja", "the-fed", "berita-berdampak-tinggi", "kalender-ekonomi"],
    },
    {
      kind: "table",
      head: [tx("", ""), tx("Fundamental", "Fundamental"), tx("Teknikal", "Technical")],
      rows: [
        [tx("Pertanyaan", "Question"), tx("Mengapa harga bergerak?", "Why does price move?"), tx("Di mana harga bereaksi?", "Where does price react?")],
        [tx("Yang dibaca", "What's read"), tx("Data ekonomi dan bank sentral", "Economic data and central banks"), tx("Chart dan pola harga", "Charts and price patterns")],
        [tx("Jangka waktu", "Time frame"), tx("Minggu sampai bulan", "Weeks to months"), tx("Menit sampai minggu", "Minutes to weeks")],
        [tx("Kelemahan", "Weakness"), tx("Waktunya sulit ditebak", "Timing is hard to call"), tx("Tidak menjelaskan penyebab", "Doesn't explain causes")],
      ],
      note: tx("Keduanya bisa dipakai bersama: fundamental untuk menentukan arah, teknikal untuk menentukan tempat masuk dan stop loss.", "They can be used together: fundamentals for direction, technicals for entry and stop placement."),
    },
    {
      kind: "table",
      head: [tx("Contoh CPI", "CPI example"), tx("Hasil", "Actual"), tx("Perkiraan", "Forecast"), tx("Kejutan", "Surprise")],
      rows: [
        [tx("Bulan A", "Month A"), tx("3,5%", "3.5%"), tx("3,3%", "3.3%"), tx("+0,2: lebih panas dari dugaan", "+0.2: hotter than expected")],
        [tx("Bulan B", "Month B"), tx("3,5%", "3.5%"), tx("3,5%", "3.5%"), tx("0: tidak ada kejutan", "0: no surprise")],
        [tx("Bulan C", "Month C"), tx("3,5%", "3.5%"), tx("3,7%", "3.7%"), tx("−0,2: lebih dingin dari dugaan", "−0.2: cooler than expected")],
      ],
      note: tx(
        "Kunci utamanya: perkiraan pasar. Sebelum data keluar, harga sudah berisi dugaan pelaku pasar (priced in). Yang menggerakkan harga adalah selisihnya: kejutan = hasil sebenarnya − perkiraan. Hasilnya sama-sama 3,5%, tetapi reaksi pasarnya bisa berbeda di ketiga bulan itu.",
        "The key: market expectations. Before data comes out, prices already hold traders' guesses (priced in). What moves price is the gap: surprise = actual − forecast. All three months show 3.5%, yet the market's reaction can differ in each.",
      ),
    },
    {
      kind: "table",
      head: [tx("", ""), tx("Hawkish", "Hawkish"), tx("Dovish", "Dovish")],
      rows: [
        [tx("Artinya", "Meaning"), tx("Bank sentral condong ke suku bunga tinggi", "The central bank leans toward high rates"), tx("Bank sentral condong ke suku bunga rendah", "The central bank leans toward low rates")],
        [tx("Biasanya karena", "Usually because"), tx("Inflasi terlalu tinggi", "Inflation is too high"), tx("Ekonomi atau tenaga kerja melemah", "The economy or jobs are weakening")],
        [tx("Mata uangnya", "The currency"), tx("Cenderung menguat", "Tends to strengthen"), tx("Cenderung melemah", "Tends to weaken")],
      ],
    },
    {
      kind: "p",
      text: tx(
        "Uang cenderung mengalir ke tempat yang memberi bunga lebih tinggi, jadi banyak analis membandingkan selisih suku bunga dua negara. Untuk USDJPY: 2022–2023 sesuai teori (selisih melebar dari 0,35 menjadi 5,6 poin, USDJPY naik dari sekitar 115 ke 141); 2012–2014 tidak menjelaskan (selisih tetap, tetapi USDJPY naik dari sekitar 77 ke 120); 2024–2026 berlawanan (selisih menyempit dari 5,6 menjadi 2,75 poin, tetapi USDJPY naik ke sekitar 163). Dalam jangka 6 bulan, arah perubahan selisih dan arah USDJPY hanya sama di 51 dari 105 periode (dihitung tiap bulan, jadi periodenya saling tumpang tindih). Jadi selisih suku bunga berguna untuk memahami gambaran besar, bukan alat untuk menebak bulan depan.",
        "Money tends to flow toward higher interest, so many analysts compare two countries' rate gap. For USDJPY: 2022–2023 fits the theory (the gap widened from 0.35 to 5.6 points, USDJPY rose from about 115 to 141); 2012–2014 doesn't explain it (the gap stayed put, but USDJPY rose from about 77 to 120); 2024–2026 goes against it (the gap narrowed from 5.6 to 2.75 points, but USDJPY rose to about 163). Over 6-month spans, the gap's direction and USDJPY's matched in only 51 of 105 periods (measured monthly, so the periods overlap). So the rate gap helps with the big picture, not with guessing next month.",
      ),
    },
    {
      kind: "table",
      head: [tx("Bank sentral", "Central bank"), tx("Suku bunga", "Rate"), tx("Keputusan terakhir", "Last decision")],
      rows: [
        [tx("The Fed (Amerika)", "The Fed (US)"), tx("4,00–4,25%", "4.00–4.25%"), tx("Naik 0,25 poin, 9 Desember", "Up 0.25 points, 9 December")],
        [tx("ECB (zona euro)", "ECB (euro area)"), tx("2,75%", "2.75%"), tx("Naik 0,25 poin, 17 Desember", "Up 0.25 points, 17 December")],
        [tx("Bank of England (Inggris)", "Bank of England (UK)"), tx("4,00%", "4.00%"), tx("Ditahan, 17 Desember", "Held, 17 December")],
        [tx("Bank of Japan (Jepang)", "Bank of Japan"), tx("1,50%", "1.50%"), tx("Naik 0,25 poin, 18 Desember", "Up 0.25 points, 18 December")],
      ],
      note: tx("Suku bunga per Desember 2026. Angka ini akan berubah. Cek ulang sebelum dipakai [1].", "Rates as of December 2026. These will change. Check again before using them [1]."),
    },
    {
      kind: "table",
      head: [tx("Berita Amerika", "US release"), tx("Musim panas AS", "US summer"), tx("Musim dingin AS", "US winter")],
      rows: [
        [tx("CPI, NFP, dan GDP", "CPI, NFP and GDP"), tx("19.30", "19:30"), tx("20.30", "20:30")],
        [tx("Keputusan The Fed", "Fed decision"), tx("01.00 (besoknya)", "01:00 (next day)"), tx("02.00 (besoknya)", "02:00 (next day)")],
        [tx("Konferensi pers The Fed", "Fed press conference"), tx("01.30", "01:30"), tx("02.30", "02:30")],
      ],
      note: tx("Jam rilis penting dalam WIB. Musim panas di sini berarti sekitar pertengahan Maret sampai awal November.", "Key release times in WIB. Summer here means roughly mid-March to early November."),
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Cara membaca halaman faktor", "How to read a factor page"),
      text: tx(
        "Setiap faktor punya dua contoh nyata: satu sesuai teori, satu berlawanan. Kolom amber menandai saat berita keluar. Jam di chart H1 memakai WIB, sedangkan tanggalnya memakai waktu New York. Ingat arah pair-nya: jika dolar menguat, EURUSD turun dan USDJPY naik. \"Dolar\" di baris Hasil uji adalah rata-rata geraknya terhadap euro, pound, dolar Australia, yen, dan dolar Kanada, dihitung sampai penutupan New York. Contohnya sengaja dipilih yang jelas.",
        "Each factor has two real examples: one that fits the theory, one that goes against it. The amber column marks when the news came out. H1 chart times are in WIB, while dates use New York time. Remember the pair's direction: if the dollar strengthens, EURUSD falls and USDJPY rises. \"The dollar\" in the Hasil uji rows is its average move against the euro, pound, Australian dollar, yen and Canadian dollar, measured to the New York close. The examples were picked to be clear.",
      ),
    },
    {
      kind: "accordion",
      items: [
        {
          title: tx("Faktor 1: Suku bunga bank sentral", "Factor 1: Central-bank rates"),
          summary: tx("Teorinya, suku bunga naik membuat mata uangnya menguat.", "In theory, a rate rise strengthens the currency."),
          blocks: [
            {
              kind: "table",
              head: [tx("Bagian", "Part"), tx("Penjelasan", "Detail")],
              rows: [
                [tx("Yang dicek", "What to check"), tx("Keputusan, perkiraan pasar, dan arah langkah berikutnya", "The decision, market expectations and the likely next step")],
                [tx("Hasil uji", "Test result"), tx("Saat The Fed menaikkan: dolar menguat di 9 dari 22 kejadian. Saat memangkas: dolar justru menguat di 6 dari 9 kejadian", "When the Fed hiked: the dollar strengthened on 9 of 22 occasions. When it cut: the dollar actually strengthened on 6 of 9")],
              ],
            },
            {
              kind: "example",
              ids: ["fa-rate-a", "fa-rate-b"],
              captions: [
                tx("Sesuai teori, 2022: The Fed mulai menaikkan suku bunga pada 16 Maret 2022, sementara Jepang menahannya. USDJPY naik dari 118,29 ke sekitar 149,90 pada 19 Oktober.", "As theory says, 2022: the Fed began raising rates on 16 March 2022 while Japan held. USDJPY rose from 118.29 to about 149.90 by 19 October."),
                tx("Berlawanan, 2024: The Fed memangkas 0,50 poin pada 18 September 2024, lebih besar dari perkiraan. EURUSD hanya naik sebentar ke 1,1214, lalu turun sampai 1,0177 pada Januari 2025.", "The opposite, 2024: the Fed cut by 0.50 points on 18 September 2024, more than expected. EURUSD only rose briefly to 1.1214, then fell to 1.0177 by January 2025."),
              ],
            },
            { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: tx("Jangan membeli mata uang hanya karena suku bunganya naik hari ini. Tanyakan: apakah pasar sudah menduganya, dan apa langkah berikutnya?", "Don't buy a currency just because its rate rose today. Ask: had the market expected it, and what's the next step?") },
          ],
        },
        {
          title: tx("Faktor 2: Pernyataan bank sentral", "Factor 2: Central-bank statements"),
          summary: tx("Keputusannya sering sudah bisa ditebak. Yang membuat pasar bergerak adalah perkiraan langkah berikutnya.", "The decision is often predictable. What moves markets is the outlook for the next step."),
          blocks: [
            {
              kind: "table",
              head: [tx("Bagian", "Part"), tx("Penjelasan", "Detail")],
              rows: [
                [tx("Yang dicek", "What to check"), tx("Tiga hal: keputusan, penilaian ekonomi, dan petunjuk langkah berikutnya [2]", "Three things: the decision, the view of the economy, and hints at the next step [2]")],
                [tx("Hasil uji", "Test result"), tx("Setelah keputusan The Fed, dolar bergerak sekitar 33 pip sampai penutupan. Pada Rabu biasa hanya sekitar 6 pip", "After a Fed decision, the dollar moved about 33 pips to the close. On an ordinary Wednesday, only about 6")],
              ],
            },
            {
              kind: "example",
              ids: ["fa-fed-a", "fa-fed-b"],
              captions: [
                tx("Ditahan, dolar melemah, 13 Desember 2023: suku bunga tidak berubah, sesuai perkiraan. Tetapi pejabat The Fed memperkirakan tiga kali pemangkasan di 2024 [3]. EURUSD naik 102 pip dalam satu jam.", "Held, the dollar weakens, 13 December 2023: rates unchanged, as expected. But Fed officials projected three cuts in 2024 [3]. EURUSD rose 102 pips in one hour."),
                tx("Dipangkas, dolar menguat, 18 Desember 2024: suku bunga dipangkas 0,25 poin, juga sesuai perkiraan. Tetapi perkiraan pemangkasan 2025 dikurangi dari empat menjadi dua kali [4]. EURUSD turun 108 pip dalam satu jam.", "Cut, the dollar strengthens, 18 December 2024: a 0.25-point cut, also as expected. But projected 2025 cuts went from four to two [4]. EURUSD fell 108 pips in one hour."),
              ],
            },
            { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: tx("Bandingkan pernyataan baru dengan yang sebelumnya. Perubahan satu kalimat bisa lebih penting daripada keputusannya.", "Compare the new statement with the last one. A change of one sentence can matter more than the decision.") },
          ],
        },
        {
          title: tx("Faktor 3: Inflasi (CPI)", "Factor 3: Inflation (CPI)"),
          summary: tx("Inflasi yang lebih tinggi dari perkiraan membuat pasar menduga suku bunga akan lebih tinggi.", "Higher-than-expected inflation makes markets expect higher rates."),
          blocks: [
            {
              kind: "table",
              head: [tx("Bagian", "Part"), tx("Penjelasan", "Detail")],
              rows: [
                [tx("Yang dicek", "What to check"), tx("CPI tahunan, CPI bulanan, dan CPI inti (tanpa makanan dan energi)", "Yearly CPI, monthly CPI and core CPI (without food and energy)")],
                [tx("Hasil uji", "Test result"), tx("Saat selisihnya 0,2 poin atau lebih: 20 dari 31 rilis sesuai teori (65%)", "When the gap was 0.2 points or more: 20 of 31 releases followed the theory (65%)")],
              ],
            },
            {
              kind: "example",
              ids: ["fa-cpi-a", "fa-cpi-b"],
              captions: [
                tx("Sesuai teori, 10 November 2022: CPI 7,7%, perkiraan 7,9%. Inflasi mereda lebih cepat, sehingga dolar melemah. EURUSD naik 173 pip di candle rilis dan 260 pip sampai penutupan.", "As theory says, 10 November 2022: CPI 7.7%, forecast 7.9%. Inflation eased faster, so the dollar weakened. EURUSD rose 173 pips on the release candle and 260 pips by the close."),
                tx("Berbalik, 13 Oktober 2022: CPI 8,2%, perkiraan 8,1%. EURUSD sempat turun 113 pip sesuai teori, lalu berbalik dan ditutup 33 pip di atas harga awal.", "Reversed, 13 October 2022: CPI 8.2%, forecast 8.1%. EURUSD first fell 113 pips as theory says, then turned and closed 33 pips above where it started."),
              ],
            },
            { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: tx("Inflasi tinggi menguatkan mata uang dalam jangka pendek hanya jika bank sentralnya dipercaya akan bertindak. Dalam jangka panjang, inflasi tinggi menggerus nilai mata uang.", "High inflation strengthens a currency in the short run only if its central bank is trusted to act. In the long run, high inflation erodes a currency's value.") },
          ],
        },
        {
          title: tx("Faktor 4: Tenaga kerja (NFP)", "Factor 4: Jobs (NFP)"),
          summary: tx("Data tenaga kerja yang kuat membuat The Fed lebih leluasa menahan suku bunga tinggi.", "Strong jobs data gives the Fed more room to keep rates high."),
          blocks: [
            {
              kind: "table",
              head: [tx("Bagian", "Part"), tx("Penjelasan", "Detail")],
              rows: [
                [tx("Yang dicek", "What to check"), tx("Jumlah pekerjaan, tingkat pengangguran, kenaikan upah, dan revisi bulan sebelumnya", "Jobs added, the unemployment rate, wage growth and the previous month's revision")],
                [tx("Hasil uji", "Test result"), tx("Saat selisihnya 75 ribu atau lebih: 45 dari 67 rilis sesuai teori (67%)", "When the gap was 75,000 or more: 45 of 67 releases followed the theory (67%)")],
              ],
            },
            {
              kind: "example",
              ids: ["fa-nfp-a", "fa-nfp-b"],
              captions: [
                tx("Sesuai teori, 3 Februari 2023: 517 ribu pekerjaan, perkiraan 193 ribu. EURUSD turun 92 pip di candle rilis dan 139 pip sampai penutupan.", "As theory says, 3 February 2023: 517,000 jobs, forecast 193,000. EURUSD fell 92 pips on the release candle and 139 pips by the close."),
                tx("Berlawanan, 4 November 2022: 261 ribu, di atas perkiraan 197 ribu, tetapi dolar jatuh. Tingkat pengangguran naik ke 3,7% dan kenaikan upah tahunan melambat [5]. EURUSD naik 162 pip sampai penutupan.", "The opposite, 4 November 2022: 261,000, above the 197,000 forecast, yet the dollar fell. Unemployment rose to 3.7% and yearly wage growth slowed [5]. EURUSD rose 162 pips by the close."),
              ],
            },
            { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: tx("Baca seluruh laporannya. Satu angka utama bisa kalah oleh pengangguran dan upah.", "Read the whole report. One headline number can lose out to unemployment and wages.") },
          ],
        },
        {
          title: tx("Faktor 5: Sentimen risiko", "Factor 5: Risk sentiment"),
          summary: tx("Saat pasar takut, uang sering pindah ke mata uang yang dianggap aman (safe haven), seperti dolar Amerika, yen, dan franc Swiss.", "When markets are afraid, money often moves to currencies seen as safe (safe havens), such as the US dollar, yen and Swiss franc."),
          blocks: [
            {
              kind: "table",
              head: [tx("Bagian", "Part"), tx("Penjelasan", "Detail")],
              rows: [
                [tx("Yang dicek", "What to check"), tx("Bursa saham dunia, berita perang atau krisis, dan posisi carry trade", "World stock markets, war or crisis news, and carry-trade positioning")],
                [tx("Hasil uji", "Test result"), tx("Tidak diuji, karena tidak ada jadwal dan angka perkiraan yang pasti", "Not tested, as there's no fixed schedule or forecast figure")],
              ],
            },
            {
              kind: "example",
              ids: ["fa-risk-a", "fa-risk-b"],
              captions: [
                tx("Sesuai teori, Agustus 2024: data ekonomi Amerika melemah dan carry trade yen dibongkar besar-besaran [6]. USDJPY sempat jatuh ke 141,69 pada 5 Agustus.", "As theory says, August 2024: US data weakened and the yen carry trade was unwound on a large scale [6]. USDJPY fell as low as 141.69 on 5 August."),
                tx("Berlawanan, Februari 2022: saat Rusia menyerang Ukraina, yen tidak menguat lama. USDJPY justru naik dari 115,00 ke puncak 125,10 pada 28 Maret, setelah The Fed mulai menaikkan suku bunga.", "The opposite, February 2022: when Russia invaded Ukraine, the yen didn't strengthen for long. USDJPY rose from 115.00 to a 125.10 peak on 28 March, after the Fed began raising rates."),
              ],
            },
            { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: tx("Label \"safe haven\" tidak berlaku setiap saat. Lihat apa penyebab ketakutannya dan siapa yang terkena dampaknya.", "The \"safe haven\" label doesn't always apply. Look at what's causing the fear and who it hits.") },
          ],
        },
      ],
    },
    {
      kind: "table",
      head: [tx("Faktor", "Factor"), tx("Pengaruhnya", "Effect"), tx("Catatan", "Note")],
      rows: [
        [tx("GDP", "GDP"), tx("Pertumbuhan kuat mendukung mata uang", "Strong growth supports the currency"), tx("Dibahas lengkap di pelajaran GDP", "Covered fully in the GDP lesson")],
        [tx("PMI", "PMI"), tx("Survei perusahaan, keluar lebih cepat dari GDP", "A business survey, out sooner than GDP"), tx("Di atas 50 berarti kegiatan meningkat", "Above 50 means activity is rising")],
        [tx("Penjualan ritel", "Retail sales"), tx("Menunjukkan kekuatan belanja masyarakat", "Shows how strongly people spend"), tx("Angkanya sering berubah-ubah", "The figures swing a lot")],
        [tx("Neraca perdagangan", "Trade balance"), tx("Ekspor besar menambah permintaan mata uang", "Big exports add demand for the currency"), tx("Pengaruhnya biasanya lambat", "Usually a slow effect")],
        [tx("Harga komoditas", "Commodity prices"), tx("Bisa memengaruhi dolar Australia dan Kanada", "Can affect the Australian and Canadian dollars"), tx("Hubungannya berubah dari waktu ke waktu", "The link changes over time")],
        [tx("Politik dan intervensi", "Politics and intervention"), tx("Pemilu, tarif, atau pemerintah membeli mata uangnya", "Elections, tariffs, or a government buying its currency"), tx("Bisa datang tanpa jadwal", "Can come with no schedule")],
      ],
    },
    { kind: "related", slugs: ["gdp"] },
    {
      kind: "table",
      head: [tx("Data", "Data"), tx("Jumlah rilis", "Releases"), tx("30 menit pertama", "First 30 minutes"), tx("Sampai penutupan", "To the close")],
      rows: [
        [tx("NFP", "NFP"), tx("67", "67"), tx("73% ± 11", "73% ± 11"), tx("67% ± 11", "67% ± 11")],
        [tx("CPI", "CPI"), tx("31", "31"), tx("68% ± 16", "68% ± 16"), tx("65% ± 17", "65% ± 17")],
        [tx("GDP", "GDP"), tx("26", "26"), tx("54% ± 19", "54% ± 19"), tx("77% ± 16", "77% ± 16")],
      ],
      note: tx(
        "Seberapa sering teorinya benar: persentase dolar bergerak sesuai teori, hanya untuk rilis yang jauh dari perkiraan (75 ribu untuk NFP, 0,2 poin untuk CPI, 0,5 poin untuk GDP). Tanda ± adalah rentang ketidakpastian 95%. Untuk NFP, hasilnya jelas lebih baik daripada lempar koin. Untuk CPI dan GDP jumlah contohnya masih sedikit, jadi buktinya lebih lemah. Ini juga bukan berarti mudah dijadikan untung: gerakan awalnya sangat cepat, spread bisa melebar, dan uji ini menghitung dari harga 30 menit sebelum rilis, yang tidak mungkin dipakai tanpa menebak hasilnya.",
        "How often the theory held: the share of releases where the dollar moved as theory says, only for releases far from forecast (75,000 for NFP, 0.2 points for CPI, 0.5 points for GDP). ± is the 95% uncertainty range. For NFP it's clearly better than a coin toss. For CPI and GDP there are still few examples, so the evidence is weaker. Nor does it mean easy profit: the first move is very fast, spreads can widen, and the test measures from the price 30 minutes before the release, which you can't use without guessing the result.",
      ),
    },
    {
      kind: "steps",
      title: tx("Menyusun pandangan dalam 5 langkah", "Building a view in 5 steps"),
      items: [
        tx("Pilih satu pair dan tulis kedua mata uangnya.", "Pick one pair and write down both currencies."),
        tx("Bandingkan suku bunga sekarang dan perkiraan arahnya.", "Compare current rates and their expected direction."),
        tx("Bandingkan inflasi dan tenaga kerja. Negara mana yang lebih mungkin menahan suku bunga tinggi?", "Compare inflation and jobs. Which country is likelier to keep rates high?"),
        tx("Cek suasana pasar. Tenang atau takut?", "Check the market mood. Calm or afraid?"),
        tx("Tulis kesimpulan beserta syarat batalnya. Apa yang harus terjadi supaya pandanganmu dianggap salah?", "Write your conclusion with what would cancel it. What would have to happen for your view to be wrong?"),
      ],
    },
    {
      kind: "table",
      head: [tx("Yang dicek", "What's checked"), tx("Dolar Amerika", "US dollar"), tx("Euro", "Euro")],
      rows: [
        [tx("Suku bunga (Des 2026)", "Rate (Dec 2026)"), tx("4,00–4,25%", "4.00–4.25%"), tx("2,75%", "2.75%")],
        [tx("Keputusan terakhir", "Last decision"), tx("Naik 0,25 poin", "Up 0.25 points"), tx("Naik 0,25 poin", "Up 0.25 points")],
        [tx("Langkah berikutnya", "Next step"), tx("Cek perkiraan pasar", "Check market expectations"), tx("Cek perkiraan pasar", "Check market expectations")],
        [tx("Inflasi terbaru", "Latest inflation"), tx("CPI 3,7%", "CPI 3.7%"), tx("Cek kalender", "Check the calendar")],
        [tx("Kejutan data terakhir", "Last data surprise"), tx("NFP −6 ribu, perkiraan +92 ribu", "NFP −6,000, forecast +92,000"), tx("Cek kalender", "Check the calendar")],
      ],
      note: tx(
        "Contoh lembar kerja untuk EURUSD, per Desember 2026, bukan saran trading. Terlihat bahwa sinyalnya tidak selalu searah: bunga dolar lebih tinggi, tetapi data tenaga kerjanya mengecewakan. Itu wajar. Jika sinyalnya bertentangan, pandangan netral juga jawaban yang benar.",
        "An example worksheet for EURUSD, as of December 2026, not trading advice. The signals don't all agree: the dollar's rate is higher, but its jobs data disappointed. That's normal. When signals conflict, a neutral view is a right answer too.",
      ),
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx("The Fed menaikkan suku bunga 0,25 poin, persis sesuai perkiraan, dan dolar justru melemah. Mengapa itu bisa terjadi?", "The Fed raises rates by 0.25 points, exactly as expected, and the dollar weakens. How can that happen?"),
          options: [tx("Datanya salah", "The data is wrong"), tx("Kenaikannya sudah diperhitungkan pasar; yang menggerakkan harga adalah kejutan dan petunjuk langkah berikutnya", "The hike was priced in; what moves price is the surprise and the hint at the next step")],
          answer: 1,
          explain: tx("Dalam uji 2013–2026, saat The Fed menaikkan suku bunga, dolar hanya menguat di 9 dari 22 kejadian. Pasar bergerak karena perubahan perkiraan.", "In a 2013–2026 test, when the Fed hiked, the dollar strengthened on only 9 of 22 occasions. Markets move on changes in expectations."),
        },
        {
          scenario: tx("NFP keluar 261 ribu, di atas perkiraan 197 ribu, tetapi pengangguran naik dan upah melambat. Apa yang sebaiknya kamu lakukan sebelum menyimpulkan arah dolar?", "NFP comes in at 261,000, above the 197,000 forecast, but unemployment rose and wages slowed. What should you do before deciding the dollar's direction?"),
          options: [tx("Langsung beli dolar karena angka utamanya bagus", "Buy the dollar straight away, the headline is good"), tx("Baca seluruh laporannya: pengangguran dan upah bisa mengalahkan angka utama", "Read the whole report: unemployment and wages can outweigh the headline")],
          answer: 1,
          explain: tx("Pada 4 November 2022, persis seperti ini, dolar jatuh dan EURUSD naik 162 pip sampai penutupan.", "On 4 November 2022, exactly this happened: the dollar fell and EURUSD rose 162 pips by the close."),
        },
        {
          scenario: tx("Lembar kerjamu: bunga dolar lebih tinggi dari euro, tetapi data tenaga kerja AS mengecewakan. Pandangan apa yang wajar?", "Your worksheet: the dollar's rate is above the euro's, but US jobs data disappointed. What view is reasonable?"),
          options: [tx("Harus memilih buy atau sell", "You must pick buy or sell"), tx("Netral juga jawaban yang benar saat sinyalnya bertentangan", "Neutral is a right answer too when signals conflict")],
          answer: 1,
          explain: tx("Fundamental membantu menentukan arah dan risiko. Jika sinyalnya bertentangan, pandangan netral juga benar, dan tulis syarat batal untuk setiap pandangan.", "Fundamentals help with direction and risk. When signals conflict, neutral is right too; write what would cancel any view you take."),
        },
      ],
    },
    {
      kind: "table",
      head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
      rows: [
        [tx("Hanya melihat satu negara", "Looking at one country only"), tx("Selalu bandingkan dua mata uang", "Always compare the two currencies")],
        [tx("Bereaksi pada angka, bukan kejutannya", "Reacting to the number, not the surprise"), tx("Catat perkiraan sebelum rilis", "Note the forecast before the release")],
        [tx("Mencari alasan setelah harga bergerak", "Finding reasons after price has moved"), tx("Tulis pandangan sebelum rilis", "Write your view before the release")],
        [tx("Menahan posisi rugi karena fundamentalnya bagus", "Holding a loser because the fundamentals look good"), tx("Pakai stop loss dan syarat batal", "Use a stop loss and a cancel condition")],
        [tx("Mengikuti semua berita", "Following every piece of news"), tx("Fokus pada suku bunga, inflasi, dan tenaga kerja", "Focus on rates, inflation and jobs")],
      ],
    },
    {
      kind: "points",
      title: tx("Checklist analisis fundamental", "Fundamental-analysis checklist"),
      items: [
        tx("Saya tahu suku bunga kedua mata uang", "I know both currencies' rates"),
        tx("Saya tahu rilis penting minggu ini dalam WIB", "I know this week's key releases in WIB"),
        tx("Saya mencatat perkiraan sebelum data keluar", "I note forecasts before data comes out"),
        tx("Pandangan saya punya syarat batal", "My view has a cancel condition"),
        tx("Risiko posisi saya sudah diatur sebelum rilis", "My position's risk is set before the release"),
        tx("Saya bisa menerima kesimpulan netral", "I can accept a neutral conclusion"),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Data rilis: hasil dan perkiraan NFP, CPI, GDP, dan keputusan The Fed dari RadixAlgo [7]. Angka perkiraan bisa berbeda sedikit antar kalender. Suku bunga Jepang dari pengumuman Bank of Japan yang dirangkum media. Data harga: candle H1 dan D1 TRY-REX, 2011 sampai Desember 2026. Gerakan NFP, CPI, dan GDP dihitung dari harga 30 menit sebelum rilis. Keputusan The Fed dihitung sejak Maret 2013, tanpa rapat darurat 2020. Selisih suku bunga memakai batas atas target The Fed. Batasannya: berita lain di hari yang sama tidak dipisahkan, dan negara selain Amerika tidak diuji.",
        "Release data: NFP, CPI, GDP actuals and forecasts and Fed decisions from RadixAlgo [7]. Forecasts can differ slightly between calendars. Japan's rates from Bank of Japan announcements as summarised by the media. Prices: TRY-REX H1 and D1 candles, 2011 to December 2026. NFP, CPI and GDP moves are measured from the price 30 minutes before the release. Fed decisions from March 2013, excluding the 2020 emergency meetings. The rate gap uses the top of the Fed's target range. Limits: other news on the same day isn't separated, and countries other than the US weren't tested.",
      ),
    },
  ],
  sources: [
    { title: "Fundamental Analysis (suku bunga per 25 Desember 2026)", publisher: "ForexTradeLab", url: "https://forextradelab.com/guide/fundamental-analysis/" },
    { title: "Dasar Analisis Fundamental Forex", publisher: "Forex-Basics.com", url: "https://forex-basics.com/id/analisis-fundamental/dasar-analisis-fundamental-forex/" },
    { title: "Keputusan The Fed 13 Desember 2023", publisher: "Axios", url: "https://www.axios.com/2023/12/13/federal-reserve-interest-rates-meeting-decision" },
    { title: "Keputusan The Fed 18 Desember 2024", publisher: "Commerzbank", url: "https://www.commerzbank.de/group/newsroom/publications/241218-eb-fed.html" },
    { title: "Laporan pasar 4 November 2022", publisher: "CNBC", url: "https://www.cnbc.com/2022/11/04/forex-markets-dollar-interest-rates-economic-outlook-inflation.html" },
    { title: "Yen menguat 5 Agustus 2024", publisher: "The Edge Malaysia", url: "https://theedgemalaysia.com/node/721649" },
    { title: "Kalender ekonomi", publisher: "RadixAlgo", url: "https://radixalgo.com/ai-economic-calendar" },
  ],
  sourcesNote: tx(
    "Pembanding: ForexMechanics (2 halaman), Valbury, Finansialku, CIMB Niaga, Didimax, HSB, IDN Times, CNN Indonesia, Letechs, Price Action Ninja, dan artikel HSBC di The Edge Malaysia.",
    "Also compared: ForexMechanics (2 pages), Valbury, Finansialku, CIMB Niaga, Didimax, HSB, IDN Times, CNN Indonesia, Letechs, Price Action Ninja and an HSBC article in The Edge Malaysia.",
  ),
}

export const gdp: Lesson = {
  slug: "gdp",
  level: 5,
  minutes: 8,
  title: tx("GDP dan pengaruhnya ke forex", "GDP and its effect on forex"),
  summary: tx(
    "Cara membaca angka GDP, empat skenario rilis dengan contoh nyata, dan seberapa sering dolar bergerak sesuai teori.",
    "How to read GDP figures, four release scenarios with real examples, and how often the dollar moved as theory says.",
  ),
  material: ["Materi GDP per Skenario"],
  blocks: [
    {
      kind: "p",
      text: tx(
        "GDP (Gross Domestic Product), atau PDB dalam bahasa Indonesia, adalah total nilai barang dan jasa yang diproduksi suatu negara dalam satu periode. Angka ini menunjukkan apakah ekonomi sedang tumbuh atau menyusut.",
        "GDP (gross domestic product), PDB in Indonesian, is the total value of goods and services a country produces in a period. It shows whether the economy is growing or shrinking.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Pasar bereaksi terhadap selisih antara hasil dan perkiraan, bukan hanya terhadap besar kecilnya GDP.", "Markets react to the gap between actual and forecast, not just to how big GDP is."),
        tx("GDP penting karena bisa mengubah perkiraan suku bunga bank sentral.", "GDP matters because it can change expectations for central-bank rates."),
        tx("Di 30 menit pertama, arah dolar hampir seperti lempar koin. Jika selisihnya besar, arahnya lebih sering sesuai teori setelah beberapa jam.", "In the first 30 minutes, the dollar's direction is almost a coin toss. With a big gap, it follows the theory more often after a few hours."),
        tx("GDP keluar terlambat, dan angkanya masih sering direvisi.", "GDP comes out late, and the figures are often revised."),
        tx("Pakai GDP untuk memahami arah besar dan mengatur risiko, bukan untuk menebak candle pertama.", "Use GDP to understand the big picture and manage risk, not to guess the first candle."),
      ],
    },
    {
      kind: "table",
      head: [tx("Huruf", "Letter"), tx("Arti", "Meaning"), tx("Contoh", "Example")],
      rows: [
        [tx("C", "C"), tx("Konsumsi rumah tangga", "Household consumption"), tx("Belanja makanan, sewa, dan liburan", "Food, rent and holidays")],
        [tx("I", "I"), tx("Investasi", "Investment"), tx("Pabrik, rumah baru, dan stok barang", "Factories, new homes and inventories")],
        [tx("G", "G"), tx("Belanja pemerintah", "Government spending"), tx("Jalan, sekolah, dan pertahanan", "Roads, schools and defence")],
        [tx("X − M", "X − M"), tx("Ekspor dikurangi impor", "Exports minus imports"), tx("Barang yang dijual ke luar dikurangi yang dibeli dari luar", "Goods sold abroad minus goods bought from abroad")],
      ],
      note: tx("GDP = C + I + G + (X − M). Impor dikurangi karena barangnya tidak diproduksi di dalam negeri [1].", "GDP = C + I + G + (X − M). Imports are subtracted because those goods aren't produced at home [1]."),
    },
    {
      kind: "table",
      head: [tx("Kolom", "Column"), tx("Angka", "Figure"), tx("Artinya", "Meaning")],
      rows: [
        [tx("Actual", "Actual"), tx("3,4%", "3.4%"), tx("Hasil yang baru dirilis", "The newly released result")],
        [tx("Forecast", "Forecast"), tx("3,2%", "3.2%"), tx("Perkiraan para ekonom sebelum rilis", "Economists' forecast before the release")],
        [tx("Previous", "Previous"), tx("2,2%", "2.2%"), tx("Angka kuartal sebelumnya, bisa sudah direvisi", "The previous quarter's figure, possibly revised")],
      ],
      note: tx("Contoh rilis GDP Amerika tanggal 29 Oktober 2026. Selisihnya 3,4 − 3,2 = +0,2 poin. Hasilnya sedikit di atas perkiraan.", "The US GDP release of 29 October 2026. The gap is 3.4 − 3.2 = +0.2 points. The result was slightly above forecast."),
    },
    {
      kind: "points",
      title: tx("Tiga istilah yang sering membingungkan", "Three confusing terms"),
      items: [
        tx("Real dan nominal. GDP real sudah dikurangi pengaruh kenaikan harga. Angka yang ramai di kalender ekonomi biasanya GDP real.", "Real and nominal. Real GDP removes the effect of rising prices. The figure in economic calendars is usually real GDP."),
        tx("Disetahunkan (annualized). Amerika melaporkan pertumbuhan kuartal seolah-olah berlangsung setahun penuh. Banyak negara lain tidak [2]. Pertumbuhan 0,6% per kuartal kira-kira sama dengan 2,4% disetahunkan, jadi jangan membandingkannya langsung.", "Annualised. The US reports quarterly growth as if it lasted a full year. Many countries don't [2]. 0.6% a quarter is roughly 2.4% annualised, so don't compare them directly."),
        tx("Resesi teknikal. Dua kuartal berturut-turut dengan GDP negatif. Ini aturan umum, bukan definisi resmi. Di Amerika, resesi ditetapkan oleh komite yang menilai banyak data [3].", "Technical recession. Two quarters in a row of negative GDP. It's a rule of thumb, not an official definition. In the US a committee looking at many data sets declares recessions [3]."),
      ],
    },
    {
      kind: "table",
      head: [tx("Rilis", "Release"), tx("Kapan", "When"), tx("Dampak ke pasar", "Market impact")],
      rows: [
        [tx("Advance", "Advance"), tx("Sekitar 1 bulan setelah kuartal berakhir", "About a month after the quarter ends"), tx("Biasanya paling besar, karena angka pertama", "Usually the biggest, as the first figure")],
        [tx("Kedua", "Second"), tx("Sekitar 2 bulan", "About 2 months"), tx("Biasanya lebih kecil, kecuali revisinya besar", "Usually smaller, unless the revision is big")],
        [tx("Ketiga", "Third"), tx("Sekitar 3 bulan", "About 3 months"), tx("Biasanya paling kecil", "Usually the smallest")],
      ],
      note: tx(
        "Jadwal rilis Amerika: pukul 8.30 pagi waktu New York, atau 19.30 WIB saat musim panas Amerika dan 20.30 saat musim dinginnya. Angka lain yang sering diikuti: GDP Inggris dari ONS, zona euro dari Eurostat, dan Indonesia dari BPS. Rilis GDP sekitar 8 pip lebih ramai daripada hari biasa di jam yang sama, tetapi jauh di bawah hari NFP, karena sebagian besar isinya sudah bisa ditebak dari data bulanan [3].",
        "US schedule: 8:30 a.m. New York time, 19:30 WIB in US summer and 20:30 in winter. Other figures often followed: UK GDP from the ONS, the euro area from Eurostat, and Indonesia from BPS. A GDP release is about 8 pips busier than an ordinary day at that hour, but far below an NFP day, because most of it can already be guessed from monthly data [3].",
      ),
    },
    {
      kind: "table",
      head: [tx("GDP lebih kuat dari perkiraan", "GDP stronger than forecast"), tx("GDP lebih lemah dari perkiraan", "GDP weaker than forecast")],
      rows: [
        [tx("Ekonomi terlihat lebih panas", "The economy looks hotter"), tx("Ekonomi terlihat melambat", "The economy looks slower")],
        [tx("Bank sentral mungkin menahan atau menaikkan suku bunga", "The central bank may hold or raise rates"), tx("Bank sentral mungkin menurunkan suku bunga", "The central bank may cut rates")],
        [tx("Mata uangnya cenderung menguat", "The currency tends to strengthen"), tx("Mata uangnya cenderung melemah", "The currency tends to weaken")],
      ],
      note: tx("Kata kuncinya \"cenderung\". Rantai ini bisa putus jika pasar sudah menduganya, atau jika ada data lain yang lebih penting.", "The key word is \"tends\". The chain can break if the market already expected it, or if other data matter more."),
    },
    { kind: "related", slugs: ["analisis-fundamental", "ekonomi-dan-mata-uang"] },
    {
      kind: "callout",
      tone: "note",
      title: tx("Cara membaca halaman skenario", "How to read a scenario page"),
      text: tx(
        "Setiap skenario punya dua contoh nyata dari chart H1. Kolom amber adalah candle saat GDP dirilis, dan jam di bawah chart memakai WIB. Garis putus-putus adalah harga saat candle itu dibuka, setengah jam sebelum rilis. Ingat: di EURUSD, dolar menguat berarti chart turun. Contohnya sengaja dipilih supaya jelas.",
        "Each scenario has two real H1 examples. The amber column is the candle when GDP came out, and times under the chart are in WIB. The dashed line is the price when that candle opened, half an hour before the release. Remember: on EURUSD, a stronger dollar means the chart goes down. The examples were picked to be clear.",
      ),
    },
    {
      kind: "accordion",
      items: [
        {
          title: tx("Skenario 1: Hasil jauh di atas perkiraan", "Scenario 1: Far above forecast"),
          summary: tx("Teorinya, dolar menguat karena pasar memperkirakan suku bunga bertahan tinggi.", "In theory, the dollar strengthens as markets expect rates to stay high."),
          blocks: [
            {
              kind: "table",
              head: [tx("Bagian", "Part"), tx("Penjelasan", "Detail")],
              rows: [
                [tx("Arah yang diharapkan", "Expected direction"), tx("Dolar menguat, EURUSD turun", "The dollar strengthens, EURUSD falls")],
                [tx("Yang perlu dicek", "What to check"), tx("Inflasi di laporan yang sama, dan apa yang mendorong GDP naik", "Inflation in the same report, and what drove GDP up")],
                [tx("Hasil uji", "Test result"), tx("7 dari 11 rilis bergerak sesuai teori sampai penutupan New York", "7 of 11 releases moved as theory says by the New York close")],
              ],
            },
            {
              kind: "example",
              ids: ["gdp-1a", "gdp-1b"],
              captions: [
                tx("Sesuai teori, 27 Juli 2023: GDP 2,4%, perkiraan 1,8%. EURUSD turun 79 pip di candle rilis dan 162 pip sampai penutupan. Di hari yang sama, komentar presiden ECB juga menekan euro [4], jadi penyebabnya bukan GDP saja.", "As theory says, 27 July 2023: GDP 2.4%, forecast 1.8%. EURUSD fell 79 pips on the release candle and 162 pips by the close. The same day, the ECB president's comments also weighed on the euro [4], so GDP wasn't the only cause."),
                tx("Berlawanan, 26 April 2019: GDP 3,2%, perkiraan 2,2%, tetapi EURUSD justru naik 30 pip dalam 4,5 jam. Inflasi inti di laporan itu hanya 1,3% [5]. Lebih dari separuh pertumbuhannya juga berasal dari stok barang dan perdagangan, yang mudah berbalik [6].", "The opposite, 26 April 2019: GDP 3.2%, forecast 2.2%, yet EURUSD rose 30 pips within 4.5 hours. Core inflation in that report was only 1.3% [5]. Over half the growth also came from inventories and trade, which easily reverse [6]."),
              ],
            },
            { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: tx("Lihat isi laporannya, bukan hanya angka utamanya. GDP tinggi dengan inflasi rendah belum tentu membuat suku bunga naik.", "Look inside the report, not just the headline. High GDP with low inflation doesn't necessarily mean higher rates.") },
          ],
        },
        {
          title: tx("Skenario 2: Hasil jauh di bawah perkiraan", "Scenario 2: Far below forecast"),
          summary: tx("Teorinya, dolar melemah karena pasar memperkirakan suku bunga bisa turun.", "In theory, the dollar weakens as markets expect rates may fall."),
          blocks: [
            {
              kind: "table",
              head: [tx("Bagian", "Part"), tx("Penjelasan", "Detail")],
              rows: [
                [tx("Arah yang diharapkan", "Expected direction"), tx("Dolar melemah, EURUSD naik", "The dollar weakens, EURUSD rises")],
                [tx("Yang perlu dicek", "What to check"), tx("Inflasi di laporan yang sama, dan revisi kuartal sebelumnya", "Inflation in the same report, and the previous quarter's revision")],
                [tx("Hasil uji", "Test result"), tx("13 dari 15 rilis bergerak sesuai teori sampai penutupan New York", "13 of 15 releases moved as theory says by the New York close")],
              ],
            },
            {
              kind: "example",
              ids: ["gdp-2a", "gdp-2b"],
              captions: [
                tx("Sesuai teori, 29 Juli 2016: GDP 1,2%, perkiraan 2,6%. EURUSD naik 36 pip di candle rilis dan 61 pip sampai penutupan. Angka kuartal sebelumnya juga direvisi turun menjadi 0,8%.", "As theory says, 29 July 2016: GDP 1.2%, forecast 2.6%. EURUSD rose 36 pips on the release candle and 61 pips by the close. The previous quarter was also revised down to 0.8%."),
                tx("Berlawanan, 27 April 2023: GDP 1,1%, perkiraan 2,0%, tetapi EURUSD turun 26 pip dalam 4,5 jam. Inflasi inti di laporan itu 4,9%, di atas perkiraan 4,7%, sehingga pasar tetap menduga suku bunga naik [7].", "The opposite, 27 April 2023: GDP 1.1%, forecast 2.0%, yet EURUSD fell 26 pips within 4.5 hours. Core inflation in that report was 4.9%, above the 4.7% forecast, so markets still expected rate rises [7]."),
              ],
            },
            { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: tx("Pertumbuhan lemah dengan inflasi tinggi membuat arah pasar sulit ditebak. Dalam kondisi itu, inflasi sering lebih diperhatikan.", "Weak growth with high inflation makes direction hard to call. Then inflation often gets more attention.") },
          ],
        },
        {
          title: tx("Skenario 3: Hasil hampir sama dengan perkiraan", "Scenario 3: About as forecast"),
          summary: tx("Tidak ada kejutan, jadi GDP sendiri tidak memberi alasan baru untuk bergerak.", "No surprise, so GDP itself gives no new reason to move."),
          blocks: [
            {
              kind: "table",
              head: [tx("Bagian", "Part"), tx("Penjelasan", "Detail")],
              rows: [
                [tx("Arah yang diharapkan", "Expected direction"), tx("Tidak ada arah yang jelas", "No clear direction")],
                [tx("Yang perlu dicek", "What to check"), tx("Berita lain di jam atau hari yang sama", "Other news in the same hour or day")],
                [tx("Hasil uji", "Test result"), tx("Saat selisihnya di bawah 0,5 poin, hanya 14 dari 32 rilis yang sesuai teori sampai penutupan", "With a gap under 0.5 points, only 14 of 32 releases followed the theory by the close")],
              ],
            },
            {
              kind: "example",
              ids: ["gdp-3a", "gdp-3b"],
              captions: [
                tx("Tenang, 30 Januari 2020: GDP 2,1%, sama dengan perkiraan. Dari harga awalnya, EURUSD paling jauh hanya bergerak 17 pip sampai penutupan New York.", "Calm, 30 January 2020: GDP 2.1%, the same as forecast. From its starting price, EURUSD moved at most 17 pips by the New York close."),
                tx("Tetap bergerak, 27 Juli 2012: GDP 1,5%, juga sama dengan perkiraan. EURUSD tetap naik 75 pip di candle rilis dan sempat mencapai 110 pip, lalu turun lagi. Gerakan ini tidak bisa dijelaskan dari selisih GDP.", "Moving anyway, 27 July 2012: GDP 1.5%, also as forecast. EURUSD still rose 75 pips on the release candle and reached 110 pips, then fell back. The gap in GDP can't explain that move."),
              ],
            },
            { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: tx("Sesuai perkiraan tidak berarti aman. Spread tetap bisa melebar, dan berita lain tetap bisa datang.", "As forecast doesn't mean safe. Spreads can still widen, and other news can still arrive.") },
          ],
        },
        {
          title: tx("Skenario 4: Reaksi awal berbalik arah", "Scenario 4: The first reaction reverses"),
          summary: tx("Gerakan pertama sering datang dari reaksi cepat. Setelah isi laporannya dibaca, arahnya bisa berubah.", "The first move is often a quick reaction. Once the report is read, the direction can change."),
          blocks: [
            {
              kind: "table",
              head: [tx("Bagian", "Part"), tx("Penjelasan", "Detail")],
              rows: [
                [tx("Arah yang diharapkan", "Expected direction"), tx("Tidak bisa dipastikan dari candle pertama", "Can't be told from the first candle")],
                [tx("Yang perlu dicek", "What to check"), tx("Konferensi pers bank sentral dan data lain di jam yang berdekatan", "Central-bank press conferences and other data near the same time")],
                [tx("Hasil uji", "Test result"), tx("Pada 40 dari 58 rilis, arah 30 menit pertama masih sama sampai penutupan. Pada 18 lainnya, arahnya berbalik", "On 40 of 58 releases, the first 30 minutes' direction held to the close. On the other 18, it reversed")],
              ],
            },
            {
              kind: "example",
              ids: ["gdp-4a", "gdp-4b"],
              captions: [
                tx("Contoh 1, 25 Januari 2024: GDP 3,3%, perkiraan 2,0%. EURUSD sempat naik 14 pip dari harga awalnya, lalu turun sampai 67 pip.", "Example 1, 25 January 2024: GDP 3.3%, forecast 2.0%. EURUSD first rose 14 pips from its starting price, then fell as far as 67 pips."),
                tx("Contoh 2, 30 Januari 2025: GDP 2,3%, perkiraan 2,7%. EURUSD naik 54 pip di candle rilis, lalu kehilangan semuanya dan ditutup 17 pip di bawah harga awal.", "Example 2, 30 January 2025: GDP 2.3%, forecast 2.7%. EURUSD rose 54 pips on the release candle, then gave it all back and closed 17 pips below its starting price."),
              ],
            },
            { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: tx("Kedua hari ini juga bertepatan dengan keputusan suku bunga ECB, yang ikut menggerakkan euro. Sebelum memakai EURUSD, cek jadwal kedua mata uangnya.", "Both days also had an ECB rate decision, which moved the euro too. Before using EURUSD, check both currencies' calendars.") },
          ],
        },
      ],
    },
    {
      kind: "points",
      title: tx("Seberapa sering teorinya benar?", "How often did the theory hold?"),
      items: [
        tx("Diuji pada 60 rilis advance GDP Amerika dari 2011 sampai 2026. Di dua rilis hasilnya sama persis dengan perkiraan, jadi arah hanya dihitung dari 58 rilis.", "Tested on 60 US advance GDP releases from 2011 to 2026. Two matched the forecast exactly, so direction is counted from 58."),
        tx("Di 30 menit pertama, arahnya hampir acak, bahkan saat selisihnya besar.", "In the first 30 minutes the direction is almost random, even with a big gap."),
        tx("Selisih besar (0,5 poin atau lebih) lebih bisa dibaca setelah beberapa jam. Rata-rata dolar bergerak sekitar 20 pip ke arah yang sesuai.", "Big gaps (0.5 points or more) read better after a few hours. On average the dollar moved about 20 pips the expected way."),
        tx("Hasil buruk lebih jelas daripada hasil bagus: 13 dari 15 rilis jauh di bawah perkiraan sesuai teori, dibanding 7 dari 11 rilis jauh di atas perkiraan.", "Bad results are clearer than good ones: 13 of 15 releases far below forecast followed the theory, against 7 of 11 far above."),
        tx("Selisih kecil tidak memberi petunjuk arah.", "Small gaps give no hint of direction."),
      ],
    },
    {
      kind: "callout",
      tone: "warning",
      title: tx("Hati-hati dengan angka 73% dan 77%", "Careful with the 73% and 77% figures"),
      text: tx(
        "Datanya hanya 26 rilis, sehingga rentang ketidakpastiannya sekitar ±17 poin. Berita lain di hari yang sama juga ikut memengaruhi. Ini petunjuk, bukan strategi yang sudah terbukti. Angka pertama juga belum final: menurut lembaga statistik Amerika (BEA), rata-rata perubahan dari rilis pertama ke rilis ketiga adalah 0,6 poin [8], lebih besar daripada banyak selisih yang diperdebatkan pasar saat rilis. Contoh ekstrem: GDP kuartal pertama 2014 awalnya dilaporkan +0,1%, dua bulan kemudian menjadi −2,9%. Contoh terbaru: kuartal ketiga 2026 berubah dari 3,4% menjadi 4,3%.",
        "There are only 26 releases, so the uncertainty range is about ±17 points. Other news on the same day also played a part. It's a hint, not a proven strategy. The first figure isn't final either: according to the US statistics agency (BEA), the average change from the first to the third release is 0.6 points [8], bigger than many gaps markets argue about on release day. An extreme case: Q1 2014 GDP was first reported at +0.1% and two months later at −2.9%. A recent one: Q3 2026 went from 3.4% to 4.3%.",
      ),
    },
    {
      kind: "steps",
      title: tx("Cara menghadapi rilis GDP", "How to handle a GDP release"),
      items: [
        tx("Cek jadwalnya di awal minggu, termasuk berita lain di jam yang sama.", "Check the schedule at the start of the week, including other news at the same time."),
        tx("Catat perkiraannya sebelum rilis.", "Note the forecast before the release."),
        tx("Putuskan posisi yang sedang terbuka: kecilkan, tutup, atau biarkan dengan stop loss yang sudah diperhitungkan.", "Decide on open positions: reduce, close, or keep with a stop you've allowed for."),
        tx("Jangan masuk di detik rilis. Spread bisa melebar dan harga eksekusi bisa meleset.", "Don't enter at the moment of release. Spreads can widen and fills can slip."),
        tx("Baca tiga hal: selisih GDP, inflasi inti di laporan yang sama, dan revisi angka sebelumnya.", "Read three things: the GDP gap, core inflation in the same report, and revisions to earlier figures."),
        tx("Tunggu minimal satu candle H1 ditutup, lalu cek apakah arahnya masuk akal dengan isi laporan.", "Wait for at least one H1 candle to close, then check the direction makes sense given the report."),
      ],
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx("GDP Amerika keluar 3,2%, perkiraan 2,2%. Inflasi inti di laporan yang sama hanya 1,3%. Apakah dolar pasti menguat?", "US GDP comes in at 3.2%, forecast 2.2%. Core inflation in the same report is only 1.3%. Will the dollar surely strengthen?"),
          options: [tx("Ya, GDP jauh di atas perkiraan", "Yes, GDP is far above forecast"), tx("Belum tentu: GDP tinggi dengan inflasi rendah belum tentu membuat suku bunga naik", "Not necessarily: high GDP with low inflation doesn't necessarily raise rates")],
          answer: 1,
          explain: tx("Pada 26 April 2019, persis seperti ini, EURUSD justru naik 30 pip dalam 4,5 jam. Baca isi laporannya, bukan hanya angka utama.", "On 26 April 2019, exactly this happened: EURUSD actually rose 30 pips within 4.5 hours. Read the report, not just the headline."),
        },
        {
          scenario: tx("GDP keluar persis sama dengan perkiraan. Apakah aman membuka posisi besar di detik rilis?", "GDP comes in exactly as forecast. Is it safe to open a big position at the moment of release?"),
          options: [tx("Ya, tidak ada kejutan", "Yes, there's no surprise"), tx("Tidak: spread bisa melebar dan berita lain tetap bisa menggerakkan harga", "No: spreads can widen and other news can still move price")],
          answer: 1,
          explain: tx("Pada 27 Juli 2012, GDP sama dengan perkiraan, tetapi EURUSD tetap naik 75 pip di candle rilis. Jangan masuk di detik rilis.", "On 27 July 2012, GDP matched the forecast, yet EURUSD still rose 75 pips on the release candle. Don't enter at the moment of release."),
        },
        {
          scenario: tx("Kamu ingin membandingkan GDP Amerika 2,4% dengan GDP Inggris 0,6%. Apa yang perlu diperhatikan?", "You want to compare US GDP of 2.4% with UK GDP of 0.6%. What should you watch for?"),
          options: [tx("Amerika jauh lebih kuat", "The US is far stronger"), tx("Satuannya beda: Amerika disetahunkan, banyak negara lain per kuartal", "Different units: the US annualises, many others report quarterly")],
          answer: 1,
          explain: tx("0,6% per kuartal kira-kira sama dengan 2,4% disetahunkan. Samakan dulu satuannya sebelum membandingkan.", "0.6% a quarter is roughly 2.4% annualised. Match the units before comparing."),
        },
      ],
    },
    {
      kind: "table",
      head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
      rows: [
        [tx("Membeli dolar karena GDP naik", "Buying the dollar because GDP rose"), tx("Bandingkan dengan perkiraan", "Compare with the forecast")],
        [tx("Membandingkan GDP Amerika dan Inggris langsung", "Comparing US and UK GDP directly"), tx("Samakan dulu satuannya", "Match the units first")],
        [tx("Memasang order beli dan jual sekaligus sebelum rilis", "Placing buy and sell orders together before the release"), tx("Ingat bahwa keduanya bisa kena saat harga bolak-balik", "Remember both can be hit when price whipsaws")],
        [tx("Menganggap angka pertama sudah pasti", "Treating the first figure as final"), tx("Ikuti revisi di rilis kedua dan ketiga", "Follow the second and third revisions")],
        [tx("Hanya melihat satu negara", "Looking at one country only"), tx("Forex membandingkan dua ekonomi sekaligus", "Forex compares two economies at once")],
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum rilis GDP", "Checklist before a GDP release"),
      items: [
        tx("Saya tahu jam rilisnya dalam WIB", "I know the release time in WIB"),
        tx("Saya tahu angka perkiraan dan angka sebelumnya", "I know the forecast and the previous figure"),
        tx("Saya sudah mengecek berita lain di jam yang sama", "I've checked other news at the same time"),
        tx("Posisi yang terbuka sudah diatur risikonya", "Open positions have their risk set"),
        tx("Saya tidak akan masuk di detik rilis", "I won't enter at the moment of release"),
        tx("Saya siap jika harga bergerak berlawanan dengan teori", "I'm ready if price moves against the theory"),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Data rilis: hasil dan perkiraan advance GDP Amerika dari RadixAlgo [9], dicocokkan dengan Forex Factory [10] untuk rilis yang tersedia di keduanya. Angka perkiraan bisa berbeda sedikit antar kalender. Data harga: candle H1 dari 5 pair utama TRY-REX. Karena rilisnya di tengah jam, gerakan dihitung dari harga 30 menit sebelum rilis. Tiga dari 63 rilis tidak dihitung karena data harganya tidak lengkap. Batasannya: data lain yang keluar bersamaan, seperti klaim pengangguran dan inflasi, tidak dipisahkan. Negara selain Amerika tidak diuji.",
        "Release data: US advance GDP actuals and forecasts from RadixAlgo [9], checked against Forex Factory [10] where both have them. Forecasts can differ slightly between calendars. Prices: H1 candles of TRY-REX's 5 main pairs. Because the release is mid-hour, moves are measured from the price 30 minutes before it. Three of 63 releases weren't counted because their price data was incomplete. Limits: other data released at the same time, such as jobless claims and inflation, isn't separated. Countries other than the US weren't tested.",
      ),
    },
  ],
  sources: [
    { title: "How GDP Affects Forex Trading", publisher: "FOREX.com", url: "https://www.forex.com/en/trading-guides/how-gdp-affects-forex-trading/" },
    { title: "GDP", publisher: "FXRoll", url: "https://www.fxroll.com/glossary/gdp" },
    { title: "GDP Growth", publisher: "CubieFX", url: "https://cubiefx.com/learn/gdp-growth" },
    { title: "EURUSD loses 0.8% (27 Juli 2023)", publisher: "XTB", url: "https://www.xtb.com/int/market-analysis/news-and-research/eurusd-loses-0-8" },
    { title: "Laporan pasar 26 April 2019", publisher: "CNBC", url: "https://www.cnbc.com/2019/04/26/forex-market-us-gdp-data-dovish-central-banks-in-focus.html" },
    { title: "Rincian GDP 26 April 2019", publisher: "Bloomberg", url: "https://www.bloomberg.com/news/articles/2019-04-26/u-s-growth-is-boon-for-trump-but-details-show-broad-slowdown" },
    { title: "Laporan pasar 27 April 2023 (Reuters lewat Kitco)", publisher: "Kitco", url: "https://www.kitco.com/news/off-the-wire/2023-04-27/us-dollar-edges-higher-gdp-jobless-claims-affirm-rate-hike-bets" },
    { title: "Reliabilitas estimasi GDP", publisher: "BEA", url: "https://bea.gov/sites/default/files/2026-10/relia.pdf" },
    { title: "Riwayat advance GDP", publisher: "RadixAlgo", url: "https://radixalgo.com/ai-economic-calendar/us-gdp-growth-rate-advance" },
    { title: "US Advance GDP q/q", publisher: "Forex Factory", url: "https://www.forexfactory.com/calendar/2-us-advance-gdp-qq" },
  ],
  sourcesNote: tx(
    "Pembanding: FOREX.com Trading Academy, ForexVue, FP Markets, dan Hantec Markets. My Forex School tidak terbaca, jadi tidak dipakai.",
    "Also compared: FOREX.com Trading Academy, ForexVue, FP Markets and Hantec Markets. My Forex School couldn't be read, so it wasn't used.",
  ),
}
