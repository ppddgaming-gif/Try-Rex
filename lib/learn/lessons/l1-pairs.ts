import type { Lesson } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi Major vs Cross Pair" and "Materi Karakter 9 Pair" (Data Learn
// 101, Level 1). Selected and trimmed for beginners, meaning unchanged; [n]
// points at each handout's source list, kept in its order. Every figure is
// the handout's own, with the date it gives. Left out of Karakter 9 Pair: the
// per-hour activity heatmap, whose numbers the handout doesn't print.

export const majorCross: Lesson = {
  slug: "major-vs-cross",
  level: 1,
  minutes: 7,
  title: tx("Major pair vs cross pair", "Major pairs vs cross pairs"),
  summary: tx(
    "Perbedaan pair mayor dan cross, cara harga cross terbentuk, dan pengaruhnya ke biaya serta risiko.",
    "How major and cross pairs differ, how a cross's price is formed, and what that means for cost and risk.",
  ),
  material: ["Materi Major vs Cross Pair"],
  blocks: [
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Major pair selalu berisi dolar AS (USD) dan satu mata uang utama lain. Cross pair tidak berisi USD.", "A major pair always has the US dollar (USD) and one other main currency. A cross pair has no USD."),
        tx("Mayor biasanya paling likuid dan spread-nya paling sempit. Cross umumnya sedikit lebih mahal [1][3].", "Majors are usually the most liquid with the tightest spreads. Crosses are generally a little more expensive [1][3]."),
        tx("Harga cross terkait dengan dua pair USD. EURJPY, misalnya, kira-kira sama dengan EURUSD × USDJPY [1].", "A cross's price is tied to two USD pairs. EURJPY, for example, is roughly EURUSD × USDJPY [1]."),
        tx("Membuka beberapa pair sekaligus bisa berarti satu taruhan yang sama, misalnya sama-sama melawan USD.", "Opening several pairs at once can be one and the same bet, for example all against the USD."),
        tx("Mayor bukan berarti lebih mudah ditebak. Mayor hanya lebih murah dan lebih andal dieksekusi [4].", "A major isn't easier to predict. It's only cheaper and more reliably filled [4]."),
      ],
    },
    { kind: "heading", text: tx("Dasar: membaca pair", "The basics: reading a pair") },
    {
      kind: "p",
      text: tx(
        "Pair ditulis BASE/QUOTE. Harga menunjukkan berapa unit quote untuk membeli satu unit base. EURUSD di 1,1000 berarti 1 euro seharga 1,10 dolar [1].",
        "A pair is written BASE/QUOTE. The price shows how many units of the quote buy one unit of the base. EURUSD at 1.1000 means 1 euro costs 1.10 dollars [1].",
      ),
    },
    {
      kind: "points",
      items: [
        tx("Buy EURUSD: membeli euro dan menjual dolar. Untung jika euro menguat terhadap dolar.", "Buy EURUSD: buying euros and selling dollars. It profits if the euro strengthens against the dollar."),
        tx("Sell EURUSD: menjual euro dan membeli dolar. Untung jika euro melemah terhadap dolar.", "Sell EURUSD: selling euros and buying dollars. It profits if the euro weakens against the dollar."),
      ],
    },
    { kind: "p", text: tx("Jadi setiap pair adalah perbandingan dua ekonomi, bukan satu.", "So every pair compares two economies, not one.") },
    { kind: "heading", text: tx("Major pair", "Major pairs") },
    {
      kind: "p",
      text: tx(
        "Ada tujuh pair mayor klasik. Bank sentral kedua negara adalah penggerak utamanya, dan keputusan bank sentral AS (The Fed) memengaruhi semuanya.",
        "There are seven classic majors. The two countries' central banks drive them most, and the US central bank's (the Fed's) decisions affect all of them.",
      ),
    },
    {
      kind: "table",
      head: [tx("Pair", "Pair"), tx("Mata uang", "Currencies"), tx("Bank sentral selain The Fed", "Central bank besides the Fed")],
      rows: [
        [tx("EURUSD", "EURUSD"), tx("Euro dan dolar AS", "Euro and US dollar"), tx("ECB", "ECB")],
        [tx("USDJPY", "USDJPY"), tx("Dolar AS dan yen Jepang", "US dollar and Japanese yen"), tx("Bank of Japan", "Bank of Japan")],
        [tx("GBPUSD", "GBPUSD"), tx("Pound Inggris dan dolar AS", "British pound and US dollar"), tx("Bank of England", "Bank of England")],
        [tx("USDCHF", "USDCHF"), tx("Dolar AS dan franc Swiss", "US dollar and Swiss franc"), tx("Swiss National Bank", "Swiss National Bank")],
        [tx("AUDUSD", "AUDUSD"), tx("Dolar Australia dan dolar AS", "Australian dollar and US dollar"), tx("Reserve Bank of Australia", "Reserve Bank of Australia")],
        [tx("USDCAD", "USDCAD"), tx("Dolar AS dan dolar Kanada", "US dollar and Canadian dollar"), tx("Bank of Canada", "Bank of Canada")],
        [tx("NZDUSD", "NZDUSD"), tx("Dolar Selandia Baru dan dolar AS", "New Zealand dollar and US dollar"), tx("Reserve Bank of New Zealand", "Reserve Bank of New Zealand")],
      ],
      note: tx(
        "Menurut survei Bank for International Settlements (BIS) April 2025, USD ada di satu sisi 89,2% transaksi valas dunia [9]. Tujuh pair mayor mencakup 58,8% nilai transaksi, dan EURUSD sendiri 20,7% [2].",
        "According to the Bank for International Settlements (BIS) survey of April 2025, the USD is on one side of 89.2% of the world's FX trades [9]. The seven majors make up 58.8% of turnover, EURUSD alone 20.7% [2].",
      ),
    },
    { kind: "heading", text: tx("Cross pair", "Cross pairs") },
    {
      kind: "p",
      text: tx(
        "Cross mempertemukan dua mata uang tanpa USD, seperti EURGBP, EURJPY, GBPJPY, AUDJPY, dan EURAUD. Pangsanya 10,9% dari transaksi global, dengan EURGBP sebagai yang terbesar [2].",
        "A cross pairs two currencies without the USD, such as EURGBP, EURJPY, GBPJPY, AUDJPY and EURAUD. Crosses are 10.9% of global turnover, EURGBP the largest [2].",
      ),
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Cross dan minor", "Cross and minor"),
      text: tx(
        "Banyak sumber memakai kedua istilah ini untuk hal yang sama. Cakupan \"minor\" bisa berbeda antar broker [2], jadi istilah cross lebih jelas.",
        "Many sources use both terms for the same thing. What counts as \"minor\" can differ between brokers [2], so \"cross\" is the clearer term.",
      ),
    },
    { kind: "heading", text: tx("Bagaimana harga cross terbentuk", "How a cross's price is formed") },
    {
      kind: "table",
      head: [tx("Posisi USD", "Where USD sits"), tx("Cara hitung", "How it's calculated"), tx("Contoh (kurs ilustrasi)", "Example (illustrative rates)")],
      rows: [
        [
          tx("Berseberangan (satu di quote, satu di base)", "Opposite sides (one as quote, one as base)"),
          tx("Dikalikan", "Multiply"),
          tx("EURJPY = EURUSD × USDJPY = 1,1000 × 150,00 = 165,00", "EURJPY = EURUSD × USDJPY = 1.1000 × 150.00 = 165.00"),
        ],
        [
          tx("Sama (dua-duanya di quote)", "Same side (both as quote)"),
          tx("Dibagi", "Divide"),
          tx("GBPNZD = GBPUSD ÷ NZDUSD = 1,2700 ÷ 0,6000 = 2,1167", "GBPNZD = GBPUSD ÷ NZDUSD = 1.2700 ÷ 0.6000 = 2.1167"),
        ],
      ],
      note: tx(
        "Karena ada dua kaki USD, spread keduanya ikut masuk ke harga cross. Ini salah satu alasan spread cross lebih lebar [2][8]. Sebagian cross juga diperdagangkan langsung, jadi tidak selalu lewat USD [2].",
        "With two USD legs, both spreads end up in the cross's price. That's one reason crosses have wider spreads [2][8]. Some crosses also trade directly, so they don't always go through the USD [2].",
      ),
    },
    { kind: "heading", text: tx("Mengapa cross bisa bergerak lebih jauh", "Why a cross can move further") },
    {
      kind: "table",
      head: [tx("EURUSD", "EURUSD"), tx("USDJPY", "USDJPY"), tx("Hasil di EURJPY", "Result in EURJPY")],
      rows: [
        [tx("+0,5%", "+0.5%"), tx("+0,5%", "+0.5%"), tx("Sekitar +1,0%", "About +1.0%")],
        [tx("+0,5%", "+0.5%"), tx("−0,5%", "−0.5%"), tx("Sekitar 0%", "About 0%")],
        [tx("+0,5%", "+0.5%"), tx("0%", "0%"), tx("Sekitar +0,5%", "About +0.5%")],
      ],
      note: tx(
        "Cross menggabungkan gerakan dua pair, yang bisa saling menguatkan atau saling meniadakan. GBPJPY sering disebut punya rentang harian besar [1][4]. Tetapi pip yang lebih banyak tidak otomatis berarti gerakan persentasenya lebih besar [2].",
        "A cross combines two pairs' moves, which can add up or cancel out. GBPJPY is often said to have a big daily range [1][4]. But more pips doesn't automatically mean a bigger move in percent [2].",
      ),
    },
    { kind: "heading", text: tx("Perbandingan mayor dan cross", "Majors and crosses compared") },
    {
      kind: "table",
      head: [tx("Aspek", "Aspect"), tx("Major pair", "Major pair"), tx("Cross pair", "Cross pair")],
      rows: [
        [tx("Isi", "Contents"), tx("USD dan satu mata uang utama", "USD and one main currency"), tx("Dua mata uang tanpa USD", "Two currencies without USD")],
        [tx("Likuiditas", "Liquidity"), tx("Paling tinggi", "Highest"), tx("Umumnya sedikit lebih rendah", "Generally a little lower")],
        [tx("Spread", "Spread"), tx("Paling sempit", "Tightest"), tx("Umumnya lebih lebar", "Generally wider")],
        [
          tx("Berita utama", "Main news"),
          tx("Data AS dan The Fed, ditambah negara pasangannya", "US data and the Fed, plus the other country"),
          tx("Data kedua negara. Berita AS pengaruhnya kurang langsung [6]", "Both countries' data. US news matters less directly [6]"),
        ],
        [
          tx("Kelebihan", "Upside"),
          tx("Biaya rendah, banyak berita dan analisis", "Low cost, plenty of news and analysis"),
          tx("Bisa membandingkan dua ekonomi tanpa taruhan langsung pada USD", "Compares two economies without a direct bet on the USD"),
        ],
        [
          tx("Kekurangan", "Downside"),
          tx("Semua terpapar USD, mudah menumpuk risiko", "All exposed to the USD, so risk stacks up easily"),
          tx("Lebih mahal, perlu memantau dua ekonomi non-AS", "More expensive, two non-US economies to follow"),
        ],
        [tx("Tahap belajar", "Learning stage"), tx("Mulai di sini", "Start here"), tx("Setelah nyaman dengan mayor", "Once you're comfortable with majors")],
      ],
      note: tx(
        "Ini pola umum, bukan aturan pasti. Label kategori tidak menentukan spread [2]. Cek spread aktual di platform.",
        "These are general patterns, not fixed rules. A category label doesn't decide the spread [2]. Check the actual spread on the platform.",
      ),
    },
    { kind: "heading", text: tx("9 pair di Akun Demo TRY-REX", "The 9 pairs in the TRY-REX Demo Account") },
    {
      kind: "table",
      head: [tx("Kategori", "Category"), tx("Pair", "Pairs")],
      rows: [
        [tx("Mayor (5)", "Major (5)"), tx("EURUSD, GBPUSD, USDJPY, AUDUSD, USDCAD", "EURUSD, GBPUSD, USDJPY, AUDUSD, USDCAD")],
        [tx("Cross (4)", "Cross (4)"), tx("EURJPY, EURAUD, GBPCAD, GBPNZD", "EURJPY, EURAUD, GBPCAD, GBPNZD")],
      ],
      note: tx(
        "Saran untuk pemula: pilih satu atau dua pair mayor dulu, misalnya EURUSD, dan amati setiap hari sampai kamu mengenal gerakan normalnya. Setelah itu baru coba cross.",
        "For beginners: pick one or two majors first, EURUSD for example, and watch them every day until you know their normal moves. Only then try a cross.",
      ),
    },
    { kind: "heading", text: tx("Biaya: bandingkan dengan gerakan harian", "Cost: compare it with the daily move") },
    {
      kind: "table",
      head: [tx("Pair", "Pair"), tx("Spread", "Spread"), tx("Rentang harian", "Daily range"), tx("Spread ÷ rentang", "Spread ÷ range")],
      rows: [
        [tx("EURUSD (mayor)", "EURUSD (major)"), tx("0,8 pip", "0.8 pip"), tx("70 pip", "70 pips"), tx("1,1%", "1.1%")],
        [tx("GBPJPY (cross)", "GBPJPY (cross)"), tx("3 pip", "3 pips"), tx("140 pip", "140 pips"), tx("2,1%", "2.1%")],
        [tx("USDZAR (eksotis)", "USDZAR (exotic)"), tx("90 pip", "90 pips"), tx("1.500 pip", "1,500 pips"), tx("6,0%", "6.0%")],
      ],
      note: tx(
        "Spread dalam pip tidak bisa dibandingkan langsung antar pair. Bandingkan dengan rentang hariannya. Angka ini ilustrasi dari sumber [4].",
        "A spread in pips can't be compared directly across pairs. Compare it with the daily range. These figures are an illustration from source [4].",
      ),
    },
    {
      kind: "table",
      head: [tx("Pair", "Pair"), tx("1 pip dalam mata uang quote", "1 pip in the quote currency"), tx("Dalam USD", "In USD")],
      rows: [
        [tx("EURUSD", "EURUSD"), tx("US$10", "US$10"), tx("US$10,00", "US$10.00")],
        [tx("EURJPY", "EURJPY"), tx("1.000 yen", "1,000 yen"), tx("US$6,67", "US$6.67")],
        [tx("GBPCAD", "GBPCAD"), tx("10 dolar Kanada", "10 Canadian dollars"), tx("US$7,14", "US$7.14")],
        [tx("GBPNZD", "GBPNZD"), tx("10 dolar Selandia Baru", "10 New Zealand dollars"), tx("US$6,00", "US$6.00")],
      ],
      note: tx(
        "Nilai pip mengikuti mata uang quote. Tabel ini memakai 1 lot (100.000 unit) dan kurs ilustrasi USDJPY 150,00, USDCAD 1,4000, dan NZDUSD 0,6000.",
        "A pip's value follows the quote currency. This table uses 1 lot (100,000 units) and illustrative rates of USDJPY 150.00, USDCAD 1.4000 and NZDUSD 0.6000.",
      ),
    },
    {
      kind: "calc",
      title: tx("Ukuran lot dihitung ulang tiap ganti pair", "Recalculate the lot size for every pair"),
      lines: [
        tx("Risiko US$20 per trade", "Risk US$20 per trade"),
        tx("EURUSD, stop loss 20 pip: 20 ÷ (20 × 10) = 0,10 lot", "EURUSD, 20-pip stop loss: 20 ÷ (20 × 10) = 0.10 lot"),
        tx("GBPNZD, stop loss 60 pip: 20 ÷ (60 × 6) = 0,055 → dibulatkan ke bawah 0,05 lot", "GBPNZD, 60-pip stop loss: 20 ÷ (60 × 6) = 0.055 → rounded down to 0.05 lot"),
      ],
    },
    { kind: "heading", text: tx("Jebakan: risiko ganda", "The trap: doubled risk") },
    {
      kind: "table",
      head: [tx("Posisi", "Positions"), tx("Taruhan sebenarnya", "The real bet")],
      rows: [
        [
          tx("Buy EURUSD, buy GBPUSD, buy AUDUSD", "Buy EURUSD, buy GBPUSD, buy AUDUSD"),
          tx("Tiga kali menjual USD. Jika USD menguat, ketiganya bisa rugi bersamaan.", "Selling the USD three times. If the USD strengthens, all three can lose together."),
        ],
        [tx("Buy GBPJPY, buy USDJPY", "Buy GBPJPY, buy USDJPY"), tx("Dua kali menjual yen.", "Selling the yen twice.")],
        [tx("Buy EURUSD, buy USDJPY (nilai USD sama)", "Buy EURUSD, buy USDJPY (same USD value)"), tx("Mirip buy EURJPY, karena USD-nya saling menutup.", "Much like buying EURJPY, because the USD legs cancel out.")],
      ],
      note: tx(
        "Uraikan tiap posisi menjadi mata uang yang dibeli dan dijual. Jika risikomu 1% per trade, tiga posisi pertama bisa berarti risiko mendekati 3% pada satu ide yang sama.",
        "Break each position into the currency bought and the one sold. At 1% risk per trade, the first three positions can mean close to 3% risk on a single idea.",
      ),
    },
    { kind: "related", slugs: ["korelasi-pair"] },
    { kind: "heading", text: tx("Kapan pair aktif", "When pairs are active") },
    {
      kind: "table",
      head: [tx("Sesi", "Session"), tx("Musim panas", "Summer"), tx("Musim dingin", "Winter"), tx("Pair yang biasanya aktif", "Pairs usually active")],
      rows: [
        [tx("Tokyo", "Tokyo"), tx("07.00–16.00", "07:00–16:00"), tx("07.00–16.00", "07:00–16:00"), tx("USDJPY, AUDUSD, cross yen", "USDJPY, AUDUSD, yen crosses")],
        [tx("London", "London"), tx("14.00–23.00", "14:00–23:00"), tx("15.00–00.00", "15:00–00:00"), tx("EURUSD, GBPUSD, EURGBP", "EURUSD, GBPUSD, EURGBP")],
        [tx("New York", "New York"), tx("19.00–04.00", "19:00–04:00"), tx("20.00–05.00", "20:00–05:00"), tx("Mayor, termasuk USDCAD", "Majors, including USDCAD")],
      ],
      note: tx(
        "Perkiraan jam sibuk dalam WIB. Jam London dan New York bergeser satu jam karena musim panas, dan tanggal perubahannya di Eropa dan AS tidak sama persis. Saat London dan New York buka bersamaan, pasar biasanya paling ramai. Spread bisa melebar saat rollover harian dan pembukaan pasar awal pekan [4].",
        "Approximate busy hours in WIB. London and New York shift by an hour with summer time, and Europe and the US don't switch on exactly the same dates. When London and New York are open together, the market is usually busiest. Spreads can widen at the daily rollover and the weekly open [4].",
      ),
    },
    { kind: "heading", text: tx("Sekilas tentang pair eksotis", "A quick look at exotic pairs") },
    {
      kind: "p",
      text: tx(
        "Eksotis memasangkan mata uang utama dengan mata uang negara berkembang atau ekonomi yang lebih kecil, seperti USDTRY, USDZAR, USDMXN, dan USDIDR [3]. Spread-nya lebar, swap bisa besar, dan harga bisa melompat melewati stop loss [3]. Pair ini kurang cocok untuk pemula. Kategorinya bisa tumpang tindih: EURPLN adalah cross karena tanpa USD, sekaligus eksotis [2].",
        "An exotic pairs a main currency with one from an emerging or smaller economy, such as USDTRY, USDZAR, USDMXN and USDIDR [3]. Spreads are wide, swaps can be large, and price can jump past a stop loss [3]. These pairs suit beginners poorly. The categories can overlap: EURPLN is a cross because it has no USD, and an exotic too [2].",
      ),
    },
    { kind: "heading", text: tx("Salah paham yang umum", "Common misunderstandings") },
    {
      kind: "table",
      head: [tx("Anggapan", "Belief"), tx("Yang benar", "What's true")],
      rows: [
        [
          tx("\"Pair mayor adalah tujuh pair dengan transaksi terbesar\"", "\"The majors are the seven most traded pairs\""),
          tx("Tidak persis. Pada April 2025, transaksi USDCNY melampaui GBPUSD [10], tetapi USDCNY tidak termasuk mayor.", "Not quite. In April 2025, USDCNY turnover overtook GBPUSD [10], yet USDCNY isn't a major."),
        ],
        [
          tx("\"Cross tidak terpengaruh USD sama sekali\"", "\"Crosses aren't affected by the USD at all\""),
          tx("Pengaruhnya kurang langsung. Harga cross tetap terkait dengan dua pair USD.", "Less directly. A cross's price is still tied to two USD pairs."),
        ],
        [tx("\"Lebih banyak pair berarti lebih terdiversifikasi\"", "\"More pairs means more diversified\""), tx("Belum tentu. Lihat bagian risiko ganda.", "Not necessarily. See the section on doubled risk.")],
        [
          tx("\"Cross lebih menguntungkan karena gerakannya besar\"", "\"Crosses pay better because they move more\""),
          tx("Gerakan besar berlaku ke dua arah, dan stop loss biasanya perlu lebih lebar.", "Big moves go both ways, and the stop loss usually needs to be wider."),
        ],
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum memilih pair", "Checklist before choosing a pair"),
      items: [
        tx("Saya tahu mata uang mana yang saya beli dan yang saya jual", "I know which currency I'm buying and which I'm selling"),
        tx("Saya sudah mengecek spread saat ini", "I've checked the current spread"),
        tx("Saya tahu rentang harian normal pair ini", "I know this pair's normal daily range"),
        tx("Saya sudah mengecek jadwal berita kedua negara", "I've checked both countries' news calendar"),
        tx("Ukuran lot sudah dihitung dengan nilai pip pair ini", "The lot size uses this pair's pip value"),
        tx("Posisi ini tidak menggandakan risiko posisi lain", "This position doesn't double another position's risk"),
        tx("Saya sudah mencoba pair ini di akun latihan", "I've tried this pair on a practice account"),
      ],
    },
  ],
  sources: [
    { title: "Pasangan Mata Uang", publisher: "ForexBrokerListing", url: "https://www.forexbrokerlisting.com/id/belajar/forex-basics/currency-pairs/" },
    { title: "Pasangan Mayor, Minor, Eksotis (mengutip data BIS April 2025)", publisher: "Forex Mechanics", url: "https://forexmechanics.com/id/dasar-forex/pasangan-mayor-minor-eksotis/" },
    { title: "Exotic Pair (artikel broker)", publisher: "Maxco", url: "https://www.maxco.co.id/blog-id/edukasi/exotic-pair/" },
    { title: "Pasangan Mata Uang Major, Minor, Exotic", publisher: "MarketPro", url: "https://www.getmarketpro.app/id/akademi/dasar-forex/pasangan-mata-uang-major-minor-exotic" },
    { title: "Pasangan Mata Uang Forex", publisher: "Financer", url: "https://financer.id/investasi/pasangan-mata-uang-forex/" },
    { title: "FX Majors vs Crosses", publisher: "Sherpl", url: "https://sherpl.com/guides/macro-fx/fx-majors-vs-crosses" },
    { title: "Currency Pairs (artikel broker)", publisher: "CMC Markets", url: "https://www.cmcmarkets.com/en-au/cfd/learn/cfd-asset-classes/forex-currency-pairs" },
    { title: "Major vs Cross vs Exotic", publisher: "MyTrade Courses", url: "https://mytrade.courses/blog/market-analysis/major-vs-cross-vs-exotic-currency-pairs" },
    { title: "OTC foreign exchange turnover in April 2025", publisher: "BIS", url: "https://www.bis.org/statistics/rpfx25_fx.htm" },
    { title: "Global FX markets when hedging takes centre stage (Quarterly Review, Desember 2025)", publisher: "BIS", url: "https://www.bis.org/publications/qr-202512/global-fx-markets-when-hedging-takes-centre-stage" },
  ],
  sourcesNote: tx(
    "Sumber 5 dan 7 dipakai sebagai pembanding. Bank sentral, jam sesi, dan contoh hitungan tanpa nomor sumber adalah pengetahuan umum dan ilustrasi.",
    "Sources 5 and 7 were used for comparison. Central banks, session hours and worked examples without a source number are general knowledge and illustrations.",
  ),
}

export const pairCharacter: Lesson = {
  slug: "karakter-9-pair",
  level: 1,
  minutes: 8,
  title: tx("Karakter 9 pair di TRY-REX", "The character of TRY-REX's 9 pairs"),
  summary: tx(
    "Penggerak, volatilitas, jam aktif, dan pair yang bergerak bersama, dihitung dari data harga TRY-REX.",
    "What drives each pair, how much it moves, when it's active and which pairs move together, measured on TRY-REX's price data.",
  ),
  material: ["Materi Karakter 9 Pair"],
  blocks: [
    {
      kind: "callout",
      tone: "note",
      title: tx("Data per periode tertentu", "Data for a set period"),
      text: tx(
        "Angka volatilitas, jam aktif, dan korelasi di pelajaran ini dihitung dari data harga H1 yang dipakai TRY-REX, bukan dikutip dari artikel. Periode data: 29 Desember 2025 sampai 28 Desember 2026 (259 hari trading), kecuali disebut lain.",
        "The volatility, active-hour and correlation figures in this lesson are measured on the H1 price data TRY-REX uses, not quoted from articles. Data period: 29 December 2025 to 28 December 2026 (259 trading days), unless stated otherwise.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Dalam pip, GBPNZD paling liar dan AUDUSD paling tenang. Dalam persen, AUDUSD justru yang paling besar gerakannya.", "In pips, GBPNZD is the wildest and AUDUSD the calmest. In percent, AUDUSD actually moves the most."),
        tx("Hampir semua pair paling ramai pukul 19.00–23.00 WIB.", "Almost every pair is busiest at 19:00–23:00 WIB."),
        tx("Pair yen dan dolar Australia juga hidup sejak pagi. Pair dolar Kanada cenderung sepi di pagi hari.", "Yen and Australian dollar pairs are lively from the morning too. Canadian dollar pairs tend to be quiet in the morning."),
        tx("Beberapa pair bergerak hampir bersamaan, jadi membuka keduanya berarti menggandakan risiko.", "Some pairs move almost together, so opening both doubles the risk."),
        tx("Karakter pair bisa berubah. Ukur ulang secara berkala, jangan dihafal.", "A pair's character can change. Measure it again from time to time; don't memorise it."),
      ],
    },
    { kind: "heading", text: tx("Peta cepat", "Quick map") },
    {
      kind: "table",
      head: [tx("Pair", "Pair"), tx("Kategori", "Category"), tx("Hari biasa", "Typical day"), tx("Tenang–ramai", "Quiet–busy"), tx("% harga", "% of price"), tx("Spread data", "Data spread")],
      rows: [
        [tx("EURUSD", "EURUSD"), tx("Mayor", "Major"), tx("57 pip", "57 pips"), tx("34–102 pip", "34–102 pips"), tx("0,51%", "0.51%"), tx("1,0 pip", "1.0 pip")],
        [tx("GBPUSD", "GBPUSD"), tx("Mayor", "Major"), tx("73 pip", "73 pips"), tx("43–132 pip", "43–132 pips"), tx("0,56%", "0.56%"), tx("0,9 pip", "0.9 pip")],
        [tx("USDJPY", "USDJPY"), tx("Mayor", "Major"), tx("83 pip", "83 pips"), tx("47–178 pip", "47–178 pips"), tx("0,52%", "0.52%"), tx("0,5 pip", "0.5 pip")],
        [tx("AUDUSD", "AUDUSD"), tx("Mayor", "Major"), tx("51 pip", "51 pips"), tx("31–94 pip", "31–94 pips"), tx("0,73%", "0.73%"), tx("0,8 pip", "0.8 pip")],
        [tx("USDCAD", "USDCAD"), tx("Mayor", "Major"), tx("57 pip", "57 pips"), tx("39–96 pip", "39–96 pips"), tx("0,41%", "0.41%"), tx("0,9 pip", "0.9 pip")],
        [tx("EURJPY", "EURJPY"), tx("Cross", "Cross"), tx("98 pip", "98 pips"), tx("55–173 pip", "55–173 pips"), tx("0,54%", "0.54%"), tx("1,0 pip", "1.0 pip")],
        [tx("EURAUD", "EURAUD"), tx("Cross", "Cross"), tx("90 pip", "90 pips"), tx("54–159 pip", "54–159 pips"), tx("0,55%", "0.55%"), tx("2,1 pip", "2.1 pips")],
        [tx("GBPCAD", "GBPCAD"), tx("Cross", "Cross"), tx("88 pip", "88 pips"), tx("57–131 pip", "57–131 pips"), tx("0,47%", "0.47%"), tx("2,8 pip", "2.8 pips")],
        [tx("GBPNZD", "GBPNZD"), tx("Cross", "Cross"), tx("129 pip", "129 pips"), tx("84–205 pip", "84–205 pips"), tx("0,56%", "0.56%"), tx("5,3 pip", "5.3 pips")],
      ],
      note: tx(
        "Rentang harian adalah jarak harga tertinggi ke terendah dalam satu hari. \"Hari biasa\" adalah nilai tengah (median). \"Tenang–ramai\" mencakup 80% hari. Spread di tabel adalah median yang tercatat di file data. Spread di broker lain bisa berbeda.",
        "The daily range is the distance from the day's high to its low. \"Typical day\" is the middle value (median). \"Quiet–busy\" covers 80% of days. The spread is the median recorded in the data files. Other brokers' spreads can differ.",
      ),
    },
    {
      kind: "bars",
      title: tx("Rentang harian median tiap pair", "Median daily range per pair"),
      rows: [
        { name: "GBPNZD", value: 129, label: tx("129 pip", "129 pips") },
        { name: "EURJPY", value: 98, label: tx("98 pip", "98 pips") },
        { name: "EURAUD", value: 90, label: tx("90 pip", "90 pips") },
        { name: "GBPCAD", value: 88, label: tx("88 pip", "88 pips") },
        { name: "USDJPY", value: 83, label: tx("83 pip", "83 pips") },
        { name: "GBPUSD", value: 73, label: tx("73 pip", "73 pips") },
        { name: "EURUSD", value: 57, label: tx("57 pip", "57 pips") },
        { name: "USDCAD", value: 57, label: tx("57 pip", "57 pips") },
        { name: "AUDUSD", value: 51, label: tx("51 pip", "51 pips") },
      ],
      note: tx("29 Desember 2025 sampai 28 Desember 2026.", "29 December 2025 to 28 December 2026."),
    },
    { kind: "heading", text: tx("Volatilitas: tiga cara melihatnya", "Volatility: three ways to look at it") },
    {
      kind: "steps",
      items: [
        tx("Pip berguna untuk menentukan jarak stop loss.", "Pips help you set the stop-loss distance."),
        tx("Persen berguna untuk membandingkan pair secara adil, karena tingkat harganya berbeda.", "Percent compares pairs fairly, because their price levels differ."),
        tx("Dolar per lot menunjukkan uang yang benar-benar dipertaruhkan.", "Dollars per lot show the money actually at stake."),
      ],
    },
    {
      kind: "table",
      head: [tx("Pair", "Pair"), tx("Hari biasa", "Typical day"), tx("Nilai 1 pip per lot", "1 pip per lot"), tx("Gerakan per lot", "Move per lot")],
      rows: [
        [tx("GBPUSD", "GBPUSD"), tx("73 pip", "73 pips"), tx("US$10,00", "US$10.00"), tx("± US$731", "± US$731")],
        [tx("GBPNZD", "GBPNZD"), tx("129 pip", "129 pips"), tx("US$5,38", "US$5.38"), tx("± US$692", "± US$692")],
        [tx("EURUSD", "EURUSD"), tx("57 pip", "57 pips"), tx("US$10,00", "US$10.00"), tx("± US$572", "± US$572")],
        [tx("USDCAD", "USDCAD"), tx("57 pip", "57 pips"), tx("US$6,97", "US$6.97"), tx("± US$396", "± US$396")],
      ],
      note: tx(
        "GBPNZD bergerak 129 pip dan GBPUSD hanya 73 pip, tetapi dengan lot yang sama, gerakan GBPUSD dalam dolar justru sedikit lebih besar. Jadi pip besar tidak otomatis berarti risiko lebih besar. Hitung lot dari nilai pip.",
        "GBPNZD moves 129 pips and GBPUSD only 73, yet at the same lot size GBPUSD's move in dollars is slightly bigger. So more pips doesn't automatically mean more risk. Work the lot out from the pip value.",
      ),
    },
    {
      kind: "callout",
      tone: "warning",
      title: tx("Volatilitas berubah", "Volatility changes"),
      text: tx(
        "Setahun terakhir lebih tenang dari biasanya. Median EURUSD sejak 2022 adalah 70 pip, sekarang 57 pip. USDJPY turun dari 113 ke 83 pip. Meski begitu, USDJPY tetap pernah bergerak 543 pip dalam sehari, pada 30 Juli 2026.",
        "The last year has been calmer than usual. EURUSD's median since 2022 is 70 pips; now it's 57. USDJPY fell from 113 to 83 pips. Even so, USDJPY still moved 543 pips in one day, on 30 July 2026.",
      ),
    },
    { kind: "heading", text: tx("Karakter 5 pair mayor", "The 5 majors") },
    {
      kind: "points",
      title: tx("EURUSD: paling ramai dan paling teratur", "EURUSD: the busiest and most orderly"),
      items: [
        tx("Penggerak: beda kebijakan suku bunga ECB dan The Fed, serta data ekonomi AS dan zona euro [1].", "Drivers: the ECB–Fed interest-rate gap, plus US and euro-area data [1]."),
        tx("Karakter: sering dinilai rapi dan ramah untuk mengikuti tren [2]. Spread-nya termasuk yang tersempit.", "Character: often seen as tidy and trend-friendly [2]. One of the tightest spreads."),
        tx("Jam aktif: London, dan puncaknya saat New York buka.", "Active hours: London, peaking as New York opens."),
        tx("Cocok untuk: pair pertama bagi pemula.", "Suits: a beginner's first pair."),
      ],
    },
    {
      kind: "points",
      title: tx("GBPUSD: cepat dan mudah berbalik", "GBPUSD: fast and quick to turn"),
      items: [
        tx("Penggerak: kebijakan Bank of England, ekonomi Inggris, dan The Fed [1].", "Drivers: Bank of England policy, the UK economy and the Fed [1]."),
        tx("Karakter: bergerak lebih jauh dari EURUSD, sering ada lonjakan dan breakout palsu saat London buka [3][4].", "Character: moves further than EURUSD, with frequent spikes and false breakouts at the London open [3][4]."),
        tx("Jam aktif: London sampai awal New York.", "Active hours: London into early New York."),
        tx("Hati-hati: gerakan per lot dalam dolar paling besar dari 9 pair ini.", "Careful: the biggest move per lot in dollars of these 9 pairs."),
      ],
    },
    {
      kind: "points",
      title: tx("USDJPY: peka suku bunga", "USDJPY: sensitive to interest rates"),
      items: [
        tx("Penggerak: selisih suku bunga atau yield AS dan Jepang. Yen cenderung menguat saat pasar cemas, meski tidak selalu [1][4].", "Drivers: the US–Japan rate or yield gap. The yen tends to strengthen when markets are anxious, though not always [1][4]."),
        tx("Karakter: saat tren kuat, gerakannya mulus dengan sedikit koreksi [3]. Sesekali ada lonjakan sangat besar.", "Character: in a strong trend it moves smoothly with few pullbacks [3]. Now and then a very big spike."),
        tx("Jam aktif: pagi saat Tokyo buka, lalu malam saat New York.", "Active hours: morning at the Tokyo open, then evening with New York."),
        tx("Hati-hati: keputusan dan pernyataan Bank of Japan.", "Careful: Bank of Japan decisions and statements."),
      ],
    },
    {
      kind: "points",
      title: tx("AUDUSD: cermin komoditas dan Tiongkok", "AUDUSD: a mirror of commodities and China"),
      items: [
        tx("Penggerak: harga komoditas, ekonomi Tiongkok, kebijakan bank sentral Australia (RBA), dan minat risiko pasar [1][2].", "Drivers: commodity prices, China's economy, the Australian central bank (RBA) and market risk appetite [1][2]."),
        tx("Karakter: pip hariannya paling kecil, tetapi persentasenya paling besar karena harganya rendah (sekitar 0,65).", "Character: the smallest daily move in pips, but the biggest in percent because its price is low (about 0.65)."),
        tx("Jam aktif: pagi sekitar 07.00–09.00 WIB dan malam.", "Active hours: morning around 07:00–09:00 WIB, and evening."),
        tx("Hati-hati: data Tiongkok dan Australia yang rilis di pagi hari WIB.", "Careful: Chinese and Australian data released in the WIB morning."),
      ],
    },
    {
      kind: "points",
      title: tx("USDCAD: mengikuti minyak dan data Amerika Utara", "USDCAD: following oil and North American data"),
      items: [
        tx("Penggerak: harga minyak, Bank of Canada, dan The Fed [2][4].", "Drivers: oil prices, the Bank of Canada and the Fed [2][4]."),
        tx("Karakter: paling tenang secara persentase. Minyak naik cenderung menguatkan CAD, sehingga USDCAD turun, tetapi hubungan ini tidak selalu berlaku.", "Character: the calmest in percent. Rising oil tends to strengthen the CAD, so USDCAD falls, but that link doesn't always hold."),
        tx("Jam aktif: sangat terpusat di pukul 19.00–23.00 WIB. Pagi hari cenderung sepi.", "Active hours: heavily concentrated at 19:00–23:00 WIB. Mornings tend to be quiet."),
        tx("Hati-hati: data tenaga kerja AS dan Kanada sering rilis di waktu yang sama.", "Careful: US and Canadian jobs data often come out at the same time."),
      ],
    },
    { kind: "heading", text: tx("Karakter 4 pair cross", "The 4 crosses") },
    {
      kind: "points",
      title: tx("EURJPY: gabungan euro dan sentimen risiko", "EURJPY: the euro plus risk sentiment"),
      items: [
        tx("Penggerak: ECB, Bank of Japan, dan minat risiko pasar.", "Drivers: the ECB, the Bank of Japan and risk appetite."),
        tx("Karakter: bergerak lebih jauh dari USDJPY dalam pip, dan dinilai cocok untuk banyak gaya trading [3].", "Character: moves further than USDJPY in pips, and is seen to suit many trading styles [3]."),
        tx("Jam aktif: tersebar dari pagi sampai malam, dengan puncak di pembukaan London.", "Active hours: spread from morning to night, peaking at the London open."),
        tx("Hati-hati: yen bisa menguat mendadak. Hari terbesarnya setahun terakhir 527 pip.", "Careful: the yen can strengthen suddenly. Its biggest day in the last year was 527 pips."),
      ],
    },
    {
      kind: "points",
      title: tx("EURAUD: Eropa melawan komoditas", "EURAUD: Europe against commodities"),
      items: [
        tx("Penggerak: ECB melawan RBA, ditambah komoditas dan Tiongkok dari sisi AUD.", "Drivers: the ECB against the RBA, plus commodities and China on the AUD side."),
        tx("Karakter: gerakannya besar dan cepat ke dua arah [3]. Sering naik saat pasar cemas, karena AUD melemah.", "Character: big, fast moves both ways [3]. It often rises when markets are anxious, because the AUD weakens."),
        tx("Jam aktif: pagi sekitar 07.00–09.00 WIB dan malam.", "Active hours: morning around 07:00–09:00 WIB, and evening."),
        tx("Hati-hati: arahnya sering berlawanan dengan AUDUSD.", "Careful: it often moves opposite to AUDUSD."),
      ],
    },
    {
      kind: "points",
      title: tx("GBPCAD: pound dengan pengaruh minyak", "GBPCAD: the pound with an oil influence"),
      items: [
        tx("Penggerak: Bank of England, Bank of Canada, dan harga minyak.", "Drivers: the Bank of England, the Bank of Canada and oil prices."),
        tx("Karakter: arahnya sering mengikuti GBPUSD.", "Character: its direction often follows GBPUSD."),
        tx("Jam aktif: London dan New York. Paling sepi di pagi hari dibanding 8 pair lain.", "Active hours: London and New York. Quieter in the morning than the other 8 pairs."),
        tx("Hati-hati: spread sekitar tiga kali lipat pair mayor.", "Careful: a spread about three times a major's."),
      ],
    },
    {
      kind: "points",
      title: tx("GBPNZD: paling liar", "GBPNZD: the wildest"),
      items: [
        tx("Penggerak: Bank of England, bank sentral Selandia Baru (RBNZ), harga susu, dan minat risiko.", "Drivers: the Bank of England, New Zealand's central bank (RBNZ), dairy prices and risk appetite."),
        tx("Karakter: rentang hariannya terbesar dalam pip dan spread-nya paling lebar.", "Character: the biggest daily range in pips and the widest spread."),
        tx("Jam aktif: pagi dan malam. Lonjakan sekitar pukul 04.00–05.00 WIB kemungkinan besar efek spread melebar saat pergantian hari, bukan peluang.", "Active hours: morning and evening. The spike around 04:00–05:00 WIB is most likely the spread widening at the day's rollover, not an opportunity."),
        tx("Hati-hati: bukan untuk pemula. Butuh stop loss lebar dan lot kecil.", "Careful: not for beginners. It needs a wide stop loss and a small lot."),
      ],
    },
    { kind: "heading", text: tx("Jam aktif tiap pair", "Active hours per pair") },
    {
      kind: "table",
      head: [tx("Waktu (WIB)", "Time (WIB)"), tx("Sesi", "Session"), tx("Pair yang menonjol", "Pairs that stand out")],
      rows: [
        [tx("07.00–09.00", "07:00–09:00"), tx("Tokyo buka", "Tokyo opens"), tx("USDJPY, EURJPY, AUDUSD, EURAUD, GBPNZD", "USDJPY, EURJPY, AUDUSD, EURAUD, GBPNZD")],
        [tx("14.00–17.00", "14:00–17:00"), tx("London buka", "London opens"), tx("EURUSD, GBPUSD, EURJPY, GBPCAD", "EURUSD, GBPUSD, EURJPY, GBPCAD")],
        [tx("19.00–23.00", "19:00–23:00"), tx("London dan New York", "London and New York"), tx("Semua pair, terutama USDCAD, GBPCAD, GBPUSD, EURUSD", "Every pair, especially USDCAD, GBPCAD, GBPUSD, EURUSD")],
        [tx("00.00–05.00", "00:00–05:00"), tx("New York akhir", "Late New York"), tx("Mereda, spread bisa melebar sekitar 04.00–05.00", "Calming down; the spread can widen around 04:00–05:00")],
      ],
      note: tx(
        "Jam London dan New York maju satu jam (dalam WIB) saat musim panas di sana. Ini rata-rata setahun. Jam ramai berarti gerakan lebih besar, bukan lebih mudah. Saat berita besar, spread dan slippage juga bisa naik.",
        "London and New York hours move one hour earlier (in WIB) during their summer. This is a year's average. Busy hours mean bigger moves, not easier ones. Around big news, spreads and slippage can rise too.",
      ),
    },
    { kind: "heading", text: tx("Pair yang bergerak bersama", "Pairs that move together") },
    {
      kind: "table",
      head: [tx("Pasangan", "Pairs"), tx("Korelasi", "Correlation"), tx("Artinya", "What it means")],
      rows: [
        [tx("EURUSD dan GBPUSD", "EURUSD and GBPUSD"), tx("+0,86", "+0.86"), tx("Buy keduanya hampir seperti dua kali lot", "Buying both is nearly a double lot")],
        [tx("GBPUSD dan GBPCAD", "GBPUSD and GBPCAD"), tx("+0,70", "+0.70"), tx("Sama-sama taruhan pada pound", "Both are bets on the pound")],
        [tx("EURUSD dan AUDUSD", "EURUSD and AUDUSD"), tx("+0,69", "+0.69"), tx("Sama-sama melawan USD", "Both against the USD")],
        [tx("USDJPY dan EURJPY", "USDJPY and EURJPY"), tx("+0,66", "+0.66"), tx("Sama-sama melawan yen", "Both against the yen")],
        [tx("EURUSD dan USDCAD", "EURUSD and USDCAD"), tx("−0,69", "−0.69"), tx("Buy EURUSD dan sell USDCAD adalah taruhan serupa", "Buying EURUSD and selling USDCAD are similar bets")],
        [tx("AUDUSD dan EURAUD", "AUDUSD and EURAUD"), tx("−0,71", "−0.71"), tx("Buy AUDUSD dan sell EURAUD adalah taruhan serupa", "Buying AUDUSD and selling EURAUD are similar bets")],
      ],
      note: tx(
        "Korelasi +1 berarti selalu searah, −1 selalu berlawanan, dan 0 tidak berhubungan. Angka ini dari perubahan harian 29 Desember 2025 sampai 28 Desember 2026.",
        "A correlation of +1 means always the same direction, −1 always opposite, and 0 no relation. These come from daily changes, 29 December 2025 to 28 December 2026.",
      ),
    },
    { kind: "related", slugs: ["korelasi-pair"] },
    { kind: "heading", text: tx("Apakah ada pair yang paling trending?", "Is any pair the most trending?") },
    {
      kind: "p",
      text: tx(
        "Banyak artikel menyebut pair tertentu lebih sering trending. Materi ini mengujinya dengan data sejak 2022: seberapa lurus gerakan harga dalam 20 hari (0 berarti bolak-balik, 1 berarti lurus satu arah). Hasilnya hampir sama untuk semua pair, antara 0,21 dan 0,25. Artinya, tren lebih ditentukan oleh kondisi pasar daripada nama pair. Baca chart-nya, jangan mengandalkan reputasi pair.",
        "Many articles say certain pairs trend more often. This lesson tested that on data since 2022: how straight price moved over 20 days (0 is back-and-forth, 1 is a straight line one way). The result was almost the same for every pair, between 0.21 and 0.25. So trends depend on market conditions more than on the pair's name. Read the chart; don't rely on a pair's reputation.",
      ),
    },
    { kind: "heading", text: tx("Cara memakai informasi ini", "How to use this") },
    {
      kind: "points",
      items: [
        tx("Pilih pair sesuai jam luangmu. Hanya bisa pagi: USDJPY atau AUDUSD. Hanya bisa malam: EURUSD atau GBPUSD.", "Pick pairs to fit your free time. Mornings only: USDJPY or AUDUSD. Evenings only: EURUSD or GBPUSD."),
        tx("Bandingkan target dengan hari biasa. Target 100 pip dalam sehari di EURUSD (hari biasa 57 pip) jarang realistis.", "Compare your target with a typical day. A 100-pip target in one day on EURUSD (typical day 57 pips) is rarely realistic."),
        tx(
          "Sesuaikan stop loss dengan volatilitas. Salah satu patokan umum: 1 sampai 2 kali ATR di timeframe yang kamu pakai [5]. ATR adalah indikator rata-rata rentang gerak.",
          "Match the stop loss to volatility. One common rule of thumb: 1 to 2 times the ATR on your timeframe [5]. ATR is an indicator of the average range.",
        ),
        tx("Hitung ulang lot setiap ganti pair, supaya risiko uangnya tetap sama.", "Recalculate the lot for every pair, so the money at risk stays the same."),
        tx("Fokus pada satu atau dua pair sampai kamu mengenal gerakan normalnya.", "Stick to one or two pairs until you know their normal moves."),
      ],
    },
    {
      kind: "table",
      head: [tx("Tahap", "Stage"), tx("Pair", "Pairs"), tx("Alasan", "Why")],
      rows: [
        [tx("1", "1"), tx("EURUSD", "EURUSD"), tx("Biaya rendah, gerakan sedang, banyak analisis", "Low cost, moderate moves, plenty of analysis")],
        [tx("2", "2"), tx("USDJPY, AUDUSD, USDCAD", "USDJPY, AUDUSD, USDCAD"), tx("Mengenal suku bunga, komoditas, dan minyak", "Getting to know interest rates, commodities and oil")],
        [tx("3", "3"), tx("GBPUSD, EURJPY", "GBPUSD, EURJPY"), tx("Gerakan lebih cepat dan lebih besar", "Faster, bigger moves")],
        [tx("4", "4"), tx("EURAUD, GBPCAD, GBPNZD", "EURAUD, GBPCAD, GBPNZD"), tx("Spread lebih lebar, perlu manajemen risiko matang", "Wider spreads, needing mature risk management")],
      ],
      note: tx("Urutan belajar yang disarankan.", "The suggested learning order."),
    },
    { kind: "related", slugs: ["atr", "position-sizing"] },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Data harga: file H1 sembilan pair yang dipakai TRY-REX. Hari dipotong pukul 17.00 New York. Hari dengan data kurang dari 20 jam tidak dihitung. Jam di file cocok dengan GMT+2 tetap, lalu diubah ke WIB. Penjelasan penggerak tanpa nomor sumber adalah pengetahuan umum. Data masa lalu tidak menjamin gerakan berikutnya.",
        "Price data: the H1 files of the nine pairs TRY-REX uses. Days are cut at 17:00 New York. Days with under 20 hours of data are left out. File times match a fixed GMT+2 and were converted to WIB. Drivers without a source number are general knowledge. Past data doesn't guarantee the next move.",
      ),
    },
  ],
  sources: [
    { title: "Analisis Teknis dan Fundamental Pair Utama Menyambut 2026 (artikel broker)", publisher: "Didimax", url: "https://didimax.co.id/pusat-edukasi-gratis-id/analisis-teknis-fundamental-pair-utama-forex-menyambut-2026-45228" },
    { title: "Most Traded Pairs", publisher: "ForexMT4Systems", url: "https://forexmt4systems.com/guides/forex-most-traded-pairs/" },
    { title: "Which Currency Pairs Should a Beginner Choose (2015)", publisher: "Tlap", url: "https://tlap.io/en/which-currency-pairs-should-a-beginner-choose" },
    { title: "Which Major Forex Pair Trends Best (artikel promosi)", publisher: "Tradiant", url: "https://tradiant.net/which-major-forex-pair-trends-best/" },
    { title: "Forex Volatility Guide", publisher: "FXAbsolute", url: "https://fxabsolute.com/forex-volatility-guide" },
    { title: "Currency Market Timing (artikel broker, pembanding jam sesi)", publisher: "Exness", url: "https://www.exness.global/blog/currency-market-timing-when-to-trade-and-why/" },
    { title: "Volatility (pembanding angka volatilitas)", publisher: "ForexSentiment", url: "https://forexsentiment.live/volatility" },
    { title: "Volatility of Currency Pairs (pembanding)", publisher: "Trades Trend", url: "https://trades-trend.com/en/volatilnost-valyutnyh-par" },
  ],
}
