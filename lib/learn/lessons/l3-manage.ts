import type { Lesson } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi Mengelola Posisi Terbuka", "Materi Korelasi Pair" and
// "Materi Expectancy" (Data Learn 101, Level 3). Selected and trimmed for
// beginners, meaning unchanged; [n] points at each handout's source list in
// its order; test and correlation figures are the handouts', with their
// periods. Left out: the charts whose numbers the handouts don't print
// (the correlation matrix and rolling correlation, the simulation's
// distribution, the 30 equity curves); their findings stay in the text.

export const managePositions: Lesson = {
  slug: "mengelola-posisi",
  level: 3,
  minutes: 8,
  title: tx("Mengelola posisi terbuka", "Managing an open position"),
  summary: tx(
    "Break even, trailing stop, menutup sebagian, dan menutup berdasarkan waktu: cara kerja dan harga yang harus dibayar.",
    "Break even, trailing stops, partial closes and time-based exits: how each works and what it costs.",
  ),
  material: ["Materi Mengelola Posisi Terbuka"],
  blocks: [
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("SL hanya boleh digeser mendekati harga untuk mengurangi risiko. Jangan pernah menjauhkannya.", "An SL may only be moved closer to price, to cut risk. Never move it further away."),
        tx("Break even memindahkan SL ke sekitar harga masuk, satu kali. Trailing stop terus mengikuti harga.", "Break even moves the SL to around the entry, once. A trailing stop keeps following price."),
        tx("Break even tidak gratis. Kerugian penuh berkurang, tetapi trade yang seharusnya untung juga ikut terpotong.", "Break even isn't free. Full losses shrink, but trades that would have won get cut too."),
        tx("Dalam simulasi di 9 pair TRY-REX, semua cara menghasilkan rata-rata yang hampir sama. Yang berubah hanya sebaran untung dan ruginya.", "In a simulation on TRY-REX's 9 pairs, every method gave almost the same average. Only the spread of wins and losses changed."),
        tx("Tentukan aturannya sebelum masuk, bukan saat takut atau serakah.", "Set the rule before you enter, not when you're afraid or greedy."),
      ],
    },
    { kind: "heading", text: tx("Dasar: mengukur dengan R", "The basics: measuring in R") },
    {
      kind: "table",
      head: [tx("Titik", "Point"), tx("Harga", "Price"), tx("Jarak", "Distance"), tx("Hasil", "Result")],
      rows: [
        [tx("SL awal", "Initial SL"), tx("1,0970", "1.0970"), tx("−30 pip", "−30 pips"), tx("−1R (−US$30)", "−1R (−US$30)")],
        [tx("Masuk", "Entry"), tx("1,1000", "1.1000"), tx("0", "0"), tx("0", "0")],
        [tx("+1R", "+1R"), tx("1,1030", "1.1030"), tx("+30 pip", "+30 pips"), tx("+US$30", "+US$30")],
        [tx("Target (TP)", "Target (TP)"), tx("1,1060", "1.1060"), tx("+60 pip", "+60 pips"), tx("+2R (+US$60)", "+2R (+US$60)")],
      ],
      note: tx(
        "R adalah risiko awal, yaitu jarak dari harga masuk ke SL pertama. Contoh: buy EURUSD 0,1 lot di 1,1000. Memakai R membuat trade di pair dan ukuran lot yang berbeda bisa dibandingkan.",
        "R is the initial risk: the distance from the entry to the first SL. Example: buy EURUSD 0.1 lot at 1.1000. Measuring in R lets you compare trades across pairs and lot sizes.",
      ),
    },
    { kind: "heading", text: tx("Break even", "Break even") },
    {
      kind: "p",
      text: tx(
        "Setelah harga bergerak cukup jauh, SL dipindah ke sekitar harga masuk. Jika harga berbalik, posisi tertutup tanpa rugi besar. Tetapi SL tepat di harga masuk biasanya berakhir sedikit minus, karena ada komisi, swap, dan slippage [1][2]. Karena itu, beri sedikit jarak.",
        "Once price has moved far enough, the SL goes to around the entry. If price turns, the position closes without a big loss. But an SL exactly at the entry usually ends slightly negative, because of commission, swap and slippage [1][2]. So leave a little room.",
      ),
    },
    {
      kind: "points",
      items: [
        tx("Contoh: komisi US$7 per lot sama dengan 0,7 pip di EURUSD. SL perlu di sekitar 1,1001, bukan 1,1000.", "Example: a US$7 commission per lot is 0.7 pip on EURUSD. The SL needs to be around 1.1001, not 1.1000."),
        tx("Untuk posisi sell, SL diletakkan sedikit di bawah harga masuk. SL sell dicek terhadap harga ask, jadi spread ikut berpengaruh.", "For a sell, the SL goes slightly below the entry. A sell's SL is checked against the ask, so the spread matters too."),
        tx("Saat harga melompat (gap), hasilnya tetap bisa lebih buruk dari titik impas [3].", "When price gaps, the result can still be worse than break-even [3]."),
      ],
    },
    {
      kind: "table",
      head: [tx("Pemicu", "Trigger"), tx("Kelebihan", "Upside"), tx("Kekurangan", "Downside")],
      rows: [
        [tx("Harga mencapai +1R", "Price reaches +1R"), tx("Jelas dan mudah diuji", "Clear and easy to test"), tx("Mengabaikan bentuk chart [4]", "Ignores the chart's shape [4]")],
        [tx("Terbentuk swing baru searah posisi", "A new swing forms your way"), tx("Mengikuti struktur harga", "Follows price structure"), tx("Perlu latihan membaca chart", "Takes practice reading charts")],
        [tx("Setelah menutup sebagian di target pertama", "After a partial close at the first target"), tx("Sebagian untung sudah diambil", "Part of the profit is banked"), tx("Untung maksimal lebih kecil", "A smaller maximum profit")],
        [tx("Menjelang berita besar", "Before big news"), tx("Mengurangi risiko lonjakan", "Less spike risk"), tx("Tidak melindungi penuh dari gap", "Doesn't fully protect from gaps")],
      ],
      note: tx(
        "Kesalahan paling umum adalah terlalu cepat, misalnya saat baru untung 5–10 pip [5]. Harga sering kembali menguji area masuk sebelum lanjut, dan SL-mu kena oleh gerakan normal.",
        "The most common mistake is moving it too soon, say at only 5–10 pips in profit [5]. Price often comes back to test the entry area before carrying on, and your SL gets hit by a normal move.",
      ),
    },
    { kind: "heading", text: tx("Trailing stop", "Trailing stop") },
    {
      kind: "table",
      head: [tx("Cara", "Method"), tx("Aturan", "Rule"), tx("Cocok untuk", "Suits")],
      rows: [
        [tx("Pip tetap", "Fixed pips"), tx("Misalnya selalu 30 pip di belakang harga", "Always 30 pips behind price, say"), tx("Paling sederhana", "The simplest")],
        [tx("ATR", "ATR"), tx("Misalnya 1,5 sampai 2 kali ATR [6]", "1.5 to 2 times ATR, say [6]"), tx("Menyesuaikan volatilitas", "Adapting to volatility")],
        [tx("Swing", "Swing"), tx("Di bawah swing low terakhir (buy)", "Below the last swing low (buy)"), tx("Mengikuti struktur tren", "Following the trend's structure")],
        [tx("Moving average", "Moving average"), tx("Di belakang MA 20 atau 50 [7]", "Behind the 20 or 50 MA [7]"), tx("Tren yang panjang", "Long trends")],
      ],
      note: tx("SL mengikuti harga dengan jarak tertentu, dan tidak pernah mundur.", "The SL follows price at a set distance and never moves back."),
    },
    {
      kind: "points",
      items: [
        tx("Jarak terlalu sempit mudah kena gerakan normal. Jarak terlalu lebar mengembalikan banyak untung.", "Too tight a distance gets hit by normal moves. Too wide gives back a lot of profit."),
        tx("Di MT4 dan MT5, trailing baru aktif setelah untung mencapai jarak yang diatur. Jadi SL awal tetap wajib [8][9].", "In MT4 and MT5, trailing only starts once profit reaches the set distance. So the initial SL is still a must [8][9]."),
        tx("Trailing berjalan di platform, bukan di server. Jika platform ditutup, SL berhenti di posisi terakhirnya [8][9].", "Trailing runs in the platform, not on the server. If the platform closes, the SL stays where it last was [8][9]."),
        tx("Di MT5, jarak diatur dalam poin. Untuk EURUSD, 10 poin sama dengan 1 pip [6].", "In MT5 the distance is set in points. For EURUSD, 10 points are 1 pip [6]."),
      ],
    },
    { kind: "heading", text: tx("Menutup sebagian posisi", "Closing part of a position") },
    {
      kind: "table",
      head: [tx("Setelah harga menyentuh +1R", "After price touches +1R"), tx("Tutup sebagian", "Partial close"), tx("Tidak ditutup, SL tetap", "No close, SL unchanged")],
      rows: [
        [tx("Harga mencapai +2R", "Price reaches +2R"), tx("US$15 + US$30 = US$45", "US$15 + US$30 = US$45"), tx("US$60", "US$60")],
        [tx("Harga berbalik ke harga masuk, lalu ke SL awal", "Price turns back to the entry, then to the initial SL"), tx("US$15 + US$0 = US$15", "US$15 + US$0 = US$15"), tx("−US$30", "−US$30")],
      ],
      note: tx(
        "Contoh dengan 0,1 lot: tutup 0,05 lot di +1R, pindahkan SL sisanya ke titik impas, lalu biarkan sisanya menuju +2R. Hasilnya lebih stabil, tetapi untung maksimalnya lebih kecil. Biaya belum dihitung.",
        "With 0.1 lot: close 0.05 lot at +1R, move the rest's SL to break-even, and let it run to +2R. Results are steadier, but the maximum profit is smaller. Costs not counted.",
      ),
    },
    {
      kind: "p",
      text: tx(
        "Menutup berdasarkan waktu: day trader bisa menetapkan batas waktu, misalnya menutup posisi yang tidak bergerak sebelum jam rollover. Ini juga menghindari biaya swap.",
        "Closing on time: a day trader can set a time limit, closing a position that isn't moving before the rollover, for example. That also avoids the swap.",
      ),
    },
    { kind: "heading", text: tx("Diuji dengan data: cara mana yang terbaik?", "Tested on data: which method is best?") },
    {
      kind: "table",
      head: [tx("Cara", "Method"), tx("Untung rata-rata per trade yang menang", "Average win"), tx("Rata-rata semua trade", "Average of all trades"), tx("Setelah spread", "After spread")],
      rows: [
        [tx("SL tetap", "Fixed SL"), tx("+2,00R", "+2.00R"), tx("−0,01R", "−0.01R"), tx("−0,05R", "−0.05R")],
        [tx("Break even di +0,5R", "Break even at +0.5R"), tx("+2,00R", "+2.00R"), tx("0,00R", "0.00R"), tx("−0,04R", "−0.04R")],
        [tx("Break even di +1R", "Break even at +1R"), tx("+2,00R", "+2.00R"), tx("0,00R", "0.00R"), tx("−0,04R", "−0.04R")],
        [tx("Trailing 1R, mulai di +1R", "1R trailing, from +1R"), tx("+1,04R", "+1.04R"), tx("0,00R", "0.00R"), tx("−0,04R", "−0.04R")],
      ],
      note: tx(
        "Simulasi 36.878 trade di 9 pair TRY-REX, dari 2011 sampai 2026, dengan SL 1R dan target 2R. Arah buy atau sell dipilih acak, supaya yang diuji hanya cara mengelolanya.",
        "A simulation of 36,878 trades on TRY-REX's 9 pairs, 2011 to 2026, with a 1R SL and a 2R target. Buy or sell was chosen at random, so only the way of managing is tested.",
      ),
    },
    {
      kind: "points",
      title: tx("Yang bisa dipelajari", "What it shows"),
      items: [
        tx("Trailing punya persentase menang tertinggi (48%), tetapi rata-rata hasilnya sama. Jadi win rate tinggi tidak berarti lebih untung.", "Trailing has the highest win rate (48%), but the same average. So a high win rate doesn't mean more profit."),
        tx("Dari semua trade yang kena break even di +1R, 68% memang akan berakhir rugi, tetapi 32% sebenarnya akan mencapai target. Itulah harga dari break even.", "Of the trades stopped at break-even from +1R, 68% would indeed have lost, but 32% would have reached the target. That's what break-even costs."),
        tx("Mengelola SL tidak bisa mengubah entry yang asal-asalan menjadi menguntungkan. Setelah spread, semua cara di sini rugi.", "Managing the SL can't turn careless entries profitable. After the spread, every method here loses."),
      ],
    },
    {
      kind: "p",
      text: tx(
        "Pengujian dengan arah mengikuti tren sederhana (EMA 20 dan EMA 50) memberi hasil yang hampir sama. Uji sumber lain di EURUSD juga menemukan selisih antar aturan sebagian besar masih dalam batas kebetulan [1]. Di emas dan Bitcoin, sumber lain justru menemukan break even mengurangi hasil [10]. Jadi, jawabannya bergantung pada pasar dan strategimu.",
        "Testing with direction from a simple trend (EMA 20 and EMA 50) gave almost the same result. Another source's EURUSD test also found the differences between rules mostly within chance [1]. On gold and Bitcoin, another source found break-even actually reduced results [10]. So the answer depends on your market and strategy.",
      ),
    },
    {
      kind: "points",
      title: tx("Kapan break even berguna?", "When is break even useful?"),
      items: [
        tx("Saat kamu tidak bisa memantau posisi.", "When you can't watch the position."),
        tx("Saat ada batas rugi harian yang ketat.", "When there's a strict daily loss limit."),
        tx("Saat kerugian penuh membuatmu emosional dan melanggar rencana. Hasil yang lebih stabil bisa membantu disiplin.", "When full losses make you emotional and break your plan. Steadier results can help discipline."),
        tx("Saat jurnalmu sendiri menunjukkan aturan itu membantu.", "When your own journal shows the rule helps."),
      ],
    },
    {
      kind: "steps",
      title: tx("Cara menguji aturanmu sendiri", "How to test your own rule"),
      items: [
        tx("Ambil 50 trade terakhir yang sempat mencapai +1R.", "Take your last 50 trades that reached +1R."),
        tx("Untuk tiap trade, cek apakah harga kembali ke titik masuk setelah itu.", "For each, check whether price came back to the entry afterwards."),
        tx("Catat hasil dengan aturan break even dan hasil tanpa aturan itu, dalam R.", "Note the result with the break-even rule and without it, in R."),
        tx("Bandingkan jumlahnya. Pakai aturan yang hasilnya lebih baik, lalu jangan diubah di tengah jalan.", "Compare the totals. Use the better rule, then don't change it halfway."),
      ],
    },
    {
      kind: "table",
      head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
      rows: [
        [tx("Menjauhkan SL supaya tidak kena", "Moving the SL away so it isn't hit"), tx("Terima kerugian sesuai rencana. Ini salah satu kebiasaan paling merusak [7].", "Accept the planned loss. This is one of the most damaging habits [7].")],
        [tx("Break even terlalu cepat", "Break even too soon"), tx("Tunggu +1R atau swing baru", "Wait for +1R or a new swing")],
        [tx("Menganggap trade sudah \"bebas risiko\"", "Treating the trade as \"risk-free\""), tx("Tetap ada biaya, slippage, dan gap", "There are still costs, slippage and gaps")],
        [tx("Trailing jarak sama untuk semua pair", "The same trailing distance for every pair"), tx("Sesuaikan dengan ATR pair itu", "Match it to that pair's ATR")],
        [tx("Mengubah aturan sesuai suasana hati", "Changing rules with your mood"), tx("Tulis aturan di rencana sebelum masuk", "Write the rule in the plan before entering")],
        [tx("Menghapus SL karena yakin akan berbalik", "Removing the SL because you're sure it'll turn"), tx("Jangan pernah membuka posisi tanpa SL", "Never hold a position without an SL")],
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Di Akun Demo TRY-REX", "In the TRY-REX Demo Account"),
      text: tx(
        "SL dan TP bisa digeser selama posisi terbuka, tetapi tidak bisa dihapus. Menjauhkan SL ikut dinilai dalam skor Disiplin. Trailing otomatis belum tersedia, jadi kamu bisa berlatih menggeser SL secara manual sesuai rencana.",
        "SL and TP can be moved while the position is open, but not removed. Moving the SL away counts in the Disiplin score. There's no automatic trailing yet, so you can practise moving the SL by hand to plan.",
      ),
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx(
            "Buy EURUSD di 1,1000, SL 1,0970. Harga turun ke 1,0975 dan kamu yakin akan berbalik. Apa yang sebaiknya dilakukan?",
            "Buy EURUSD at 1.1000, SL 1.0970. Price falls to 1.0975 and you're sure it'll turn. What should you do?",
          ),
          options: [tx("Geser SL ke 1,0940 supaya tidak kena", "Move the SL to 1.0940 so it isn't hit"), tx("Biarkan SL di 1,0970 dan terima hasilnya", "Leave the SL at 1.0970 and accept the result"), tx("Hapus SL sampai harga kembali", "Remove the SL until price comes back")],
          answer: 1,
          explain: tx(
            "SL hanya boleh digeser mendekati harga untuk mengurangi risiko. Menjauhkannya adalah salah satu kebiasaan paling merusak, dan di Akun Demo ikut menurunkan skor Disiplin.",
            "An SL may only move closer to price, to cut risk. Moving it away is one of the most damaging habits, and in the Demo Account it lowers your Disiplin score.",
          ),
        },
        {
          scenario: tx(
            "Posisi buy baru untung 6 pip. Kamu ingin memindahkan SL ke harga masuk. Apa risikonya?",
            "A buy is only 6 pips in profit. You want to move the SL to the entry. What's the risk?",
          ),
          options: [tx("Tidak ada, posisi jadi bebas risiko", "None, the position becomes risk-free"), tx("Gerakan normal yang kembali menguji area masuk bisa menutup posisi yang sebenarnya bagus", "A normal retest of the entry area can close a trade that was actually good"), tx("Swap jadi dua kali lipat", "The swap doubles")],
          answer: 1,
          explain: tx(
            "Terlalu cepat adalah kesalahan paling umum [5]. Tunggu +1R atau swing baru. Ingat juga: SL tepat di harga masuk biasanya tetap sedikit minus karena biaya.",
            "Too soon is the most common mistake [5]. Wait for +1R or a new swing. Remember too: an SL exactly at the entry usually still ends slightly negative because of costs.",
          ),
        },
        {
          scenario: tx(
            "Trailing stop di MT5 sudah kamu atur, lalu laptop dimatikan semalaman. Apa yang terjadi?",
            "You set a trailing stop in MT5, then switch the laptop off overnight. What happens?",
          ),
          options: [tx("Trailing tetap berjalan di server", "Trailing keeps running on the server"), tx("Trailing berhenti; SL tetap di posisi terakhirnya", "Trailing stops; the SL stays at its last level"), tx("Posisi otomatis ditutup", "The position closes automatically")],
          answer: 1,
          explain: tx(
            "Trailing berjalan di platform, bukan di server. Jika platform ditutup, SL berhenti di posisi terakhirnya [8][9]. SL dan TP biasa tetap aktif karena tersimpan di server broker.",
            "Trailing runs in the platform, not on the server. If the platform closes, the SL stays where it last was [8][9]. A plain SL and TP stay active because they're stored on the broker's server.",
          ),
        },
      ],
    },
    {
      kind: "points",
      title: tx("Rencana sebelum masuk posisi", "The plan before you enter"),
      items: [
        tx("SL awal dan target sudah ditentukan", "The initial SL and target are set"),
        tx("Saya sudah menulis kapan SL akan dipindah, atau memutuskan tidak memindahkannya", "I've written when the SL will move, or decided it won't"),
        tx("Saya tahu ke harga berapa SL dipindah, termasuk biaya", "I know which price the SL moves to, costs included"),
        tx("Jarak trailing sesuai volatilitas pair", "The trailing distance fits the pair's volatility"),
        tx("Saya tahu jadwal berita dan jam rollover", "I know the news schedule and the rollover time"),
        tx("Saya tidak akan menjauhkan SL", "I won't move the SL away"),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Cara simulasi: satu trade setiap 24 candle H1 di tiap pair, masuk di harga buka, dengan 1R sama dengan 2 kali ATR(14) H1. Jika SL dan TP tersentuh di candle yang sama, dianggap kena SL. Pemindahan SL berlaku mulai candle berikutnya. Spread memakai median dari file data. Swap dan slippage tidak dihitung. Hasil simulasi masa lalu tidak menjamin hasil di masa depan.",
        "Simulation: one trade every 24 H1 candles on each pair, entering at the open, with 1R equal to 2 times the H1 ATR(14). If SL and TP were touched in the same candle, it counts as the SL. SL moves apply from the next candle. The spread is the median from the data files. Swap and slippage not counted. Past simulation results don't guarantee future results.",
      ),
    },
  ],
  sources: [
    { title: "Mengelola Posisi Terbuka (bagian awal halaman)", publisher: "Forex Mechanics", url: "https://forexmechanics.com/id/manajemen-risiko/mengelola-posisi-terbuka/" },
    { title: "Break-even: Cara Memindahkan Stop Loss", publisher: "Forex-Basics.com", url: "https://forex-basics.com/id/konsep/break-even-cara-memindahkan-stop-loss/" },
    { title: "Break Even Stop Explained", publisher: "VestNorth", url: "https://vestnorth.com/learn/forex-break-even-stop-explained/" },
    { title: "Break-Even Stops", publisher: "LiquidityScan", url: "https://liquidityscan.io/blog/break-even-stops-when-to-move-your-stop-to-entry" },
    { title: "Kapan Stop Loss Dipindahkan ke Entry", publisher: "FXDark", url: "https://www.fxdark.com/break-even-trading-kapan-stop-loss-dipindahkan-ke-entry" },
    { title: "Trailing Stop Explained (artikel broker)", publisher: "XBTFX", url: "https://xbtfx.com/blog/trailing-stop-explained-how-it-works/" },
    { title: "When to Move a Stop Loss", publisher: "PipsTrust", url: "https://pipstrust.com/en/learn/when-to-move-a-stop-loss/" },
    { title: "Trailing Stop", publisher: "MetaTrader 4 Help", url: "https://www.metatrader4.com/en/trading-platform/help/positions/trailing" },
    { title: "General Concept", publisher: "MetaTrader 5 Help", url: "https://www.metatrader5.com/en/terminal/help/trading/general_concept" },
    { title: "Move Stop Loss to Break Even (uji 2.342 trade)", publisher: "4xNeuron", url: "https://www.4xneuron.com/learn/move-stop-loss-to-break-even" },
  ],
  sourcesNote: tx(
    "Pembanding: BabyPips, HSB, Hoclamtrader, SnapPChart, Trading.glass, dan halaman manajemen transaksi Forex-Basics.com.",
    "Also compared: BabyPips, HSB, Hoclamtrader, SnapPChart, Trading.glass and Forex-Basics.com's trade-management page.",
  ),
}

export const correlation: Lesson = {
  slug: "korelasi-pair",
  level: 3,
  minutes: 7,
  title: tx("Korelasi pair dan risiko ganda", "Pair correlation and doubled risk"),
  summary: tx(
    "Membuka tiga pair belum tentu menyebar risiko. Cara membaca korelasi dan menghitung risiko yang sebenarnya.",
    "Three pairs don't necessarily spread your risk. How to read correlation and work out the real risk.",
  ),
  material: ["Materi Korelasi Pair"],
  blocks: [
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Korelasi mengukur seberapa searah dua pair bergerak, dari −1 sampai +1.", "Correlation measures how much two pairs move together, from −1 to +1."),
        tx("Dua posisi searah di pair berkorelasi tinggi hampir sama dengan satu posisi berukuran dua kali lipat.", "Two same-way positions on highly correlated pairs are almost one position of double size."),
        tx("Cara paling mudah menemukan risiko ganda: uraikan tiap posisi menjadi mata uang yang dibeli dan dijual.", "The easiest way to spot doubled risk: break each position into the currency bought and the one sold."),
        tx("Korelasi berubah. Angka tahun lalu belum tentu berlaku hari ini.", "Correlation changes. Last year's figure may not hold today."),
        tx("Korelasi negatif bukan jaminan posisi saling melindungi.", "A negative correlation doesn't guarantee positions protect each other."),
      ],
    },
    {
      kind: "table",
      head: [tx("Korelasi", "Correlation"), tx("Arti", "Meaning"), tx("Dua posisi buy berarti", "Two buys mean")],
      rows: [
        [tx("+0,7 sampai +1", "+0.7 to +1"), tx("Searah kuat", "Strongly together"), tx("Risiko hampir dobel", "Risk almost doubled")],
        [tx("+0,3 sampai +0,7", "+0.3 to +0.7"), tx("Searah sedang", "Moderately together"), tx("Risiko bertambah sebagian", "Risk partly added")],
        [tx("−0,3 sampai +0,3", "−0.3 to +0.3"), tx("Hubungan lemah", "Weak link"), tx("Relatif terpisah", "Fairly separate")],
        [tx("−0,7 sampai −0,3", "−0.7 to −0.3"), tx("Berlawanan sedang", "Moderately opposite"), tx("Sebagian saling menutup", "Partly cancelling")],
        [tx("−1 sampai −0,7", "−1 to −0.7"), tx("Berlawanan kuat", "Strongly opposite"), tx("Hampir saling menutup", "Almost cancelling")],
      ],
      note: tx("Batas ini adalah kebiasaan umum [1]. Tidak ada patokan resmi [2].", "These bands are a common convention [1]. There's no official standard [2]."),
    },
    { kind: "heading", text: tx("Korelasi 9 pair di TRY-REX", "Correlation of TRY-REX's 9 pairs") },
    {
      kind: "table",
      head: [tx("Pasangan", "Pairs"), tx("Korelasi", "Correlation"), tx("Penyebab utama", "Main reason")],
      rows: [
        [tx("EURUSD dan GBPUSD", "EURUSD and GBPUSD"), tx("+0,86", "+0.86"), tx("USD di sisi yang sama, ekonominya berdekatan", "USD on the same side, neighbouring economies")],
        [tx("GBPUSD dan GBPCAD", "GBPUSD and GBPCAD"), tx("+0,70", "+0.70"), tx("Sama-sama berisi pound", "Both contain the pound")],
        [tx("GBPUSD dan AUDUSD", "GBPUSD and AUDUSD"), tx("+0,70", "+0.70"), tx("Sama-sama terhadap USD", "Both against the USD")],
        [tx("USDJPY dan EURJPY", "USDJPY and EURJPY"), tx("+0,66", "+0.66"), tx("Sama-sama berisi yen", "Both contain the yen")],
        [tx("EURUSD dan USDCAD", "EURUSD and USDCAD"), tx("−0,69", "−0.69"), tx("USD berada di sisi yang berlawanan", "USD on opposite sides")],
        [tx("AUDUSD dan EURAUD", "AUDUSD and EURAUD"), tx("−0,71", "−0.71"), tx("AUD berada di sisi yang berlawanan", "AUD on opposite sides")],
      ],
      note: tx(
        "Korelasi perubahan harian, per periode 29 Desember 2025 sampai 28 Desember 2026. Hari-hari buruk menunjukkannya dengan jelas: dalam setahun itu ada 40 hari saat EURUSD turun tajam. GBPUSD ikut turun di 98% hari itu, sedangkan EURAUD hanya 55%, kira-kira seperti lempar koin.",
        "Correlation of daily changes, for 29 December 2025 to 28 December 2026. The bad days show it clearly: in that year EURUSD fell sharply on 40 days. GBPUSD fell too on 98% of them, EURAUD on only 55%, about a coin toss.",
      ),
    },
    { kind: "heading", text: tx("Menemukan risiko ganda", "Finding doubled risk") },
    {
      kind: "table",
      head: [tx("Posisi", "Position"), tx("EUR", "EUR"), tx("USD", "USD"), tx("JPY", "JPY"), tx("CAD", "CAD"), tx("Risiko", "Risk")],
      rows: [
        [tx("Buy EURUSD", "Buy EURUSD"), tx("+1", "+1"), tx("−1", "−1"), tx("", ""), tx("", ""), tx("1%", "1%")],
        [tx("Buy EURJPY", "Buy EURJPY"), tx("+1", "+1"), tx("", ""), tx("−1", "−1"), tx("", ""), tx("1%", "1%")],
        [tx("Sell USDCAD", "Sell USDCAD"), tx("", ""), tx("−1", "−1"), tx("", ""), tx("+1", "+1"), tx("1%", "1%")],
        [tx("Total", "Total"), tx("+2", "+2"), tx("−2", "−2"), tx("−1", "−1"), tx("+1", "+1"), tx("3%", "3%")],
      ],
      note: tx(
        "Langkah 1: uraikan posisi. Buy berarti membeli mata uang pertama dan menjual yang kedua; sell kebalikannya. Terlihat seperti tiga trade berbeda, padahal kamu dua kali bertaruh euro naik dan dua kali bertaruh dolar turun.",
        "Step 1: break the positions down. Buy means buying the first currency and selling the second; sell is the reverse. It looks like three different trades, but you're betting twice on the euro rising and twice on the dollar falling.",
      ),
    },
    {
      kind: "points",
      title: tx("Langkah 2: jumlahkan risikonya", "Step 2: add up the risk"),
      items: [
        tx("Kerugian terburuk selalu dijumlahkan. Tiga posisi dengan risiko 1% bisa rugi 3% jika semua SL kena, berapa pun korelasinya.", "The worst case always adds up. Three positions at 1% risk can lose 3% if every SL is hit, whatever the correlation."),
        tx("Korelasi menentukan seberapa mungkin itu terjadi bersamaan. Makin tinggi korelasinya, makin sering semuanya rugi di hari yang sama.", "Correlation decides how likely that is to happen together. The higher it is, the more often they all lose on the same day."),
      ],
    },
    {
      kind: "table",
      head: [tx("Dua posisi", "Two positions"), tx("Naik-turun gabungan", "Combined swing"), tx("Artinya", "Meaning")],
      rows: [
        [tx("Buy EURUSD dan buy GBPUSD", "Buy EURUSD and buy GBPUSD"), tx("1,9", "1.9"), tx("Hampir dobel", "Almost double")],
        [tx("Buy EURUSD dan sell USDCAD", "Buy EURUSD and sell USDCAD"), tx("1,8", "1.8"), tx("Hampir dobel", "Almost double")],
        [tx("Buy EURUSD dan buy EURAUD", "Buy EURUSD and buy EURAUD"), tx("1,4", "1.4"), tx("Lebih tersebar", "More spread")],
        [tx("Buy EURUSD dan buy USDCAD", "Buy EURUSD and buy USDCAD"), tx("0,8", "0.8"), tx("Sebagian besar saling menutup", "Mostly cancelling")],
      ],
      note: tx(
        "Seberapa besar naik-turun gabungan dari dua posisi dengan risiko sama. Angka 2,0 berarti sama dengan dobel posisi. Baris kedua sering mengecoh: satu buy dan satu sell terlihat seimbang, padahal keduanya bertaruh dolar turun.",
        "How big the combined swing of two equal-risk positions is. 2.0 means a doubled position. The second row often fools people: one buy and one sell look balanced, but both bet on the dollar falling.",
      ),
    },
    {
      kind: "points",
      title: tx("Langkah 3: sesuaikan", "Step 3: adjust"),
      items: [
        tx("Pilih satu pair terbaik jika beberapa pair memberi sinyal yang sama.", "Pick the single best pair when several give the same signal."),
        tx("Atau bagi risikonya. Misalnya, dua pair masing-masing 0,5%, bukan 1% [3].", "Or split the risk. Two pairs at 0.5% each, not 1%, for example [3]."),
        tx("Tetapkan batas per mata uang, misalnya total maksimal 2% untuk semua posisi yang melibatkan USD [3].", "Set a limit per currency, say 2% in total for all positions involving the USD [3]."),
      ],
    },
    { kind: "heading", text: tx("Korelasi berubah", "Correlation changes") },
    {
      kind: "points",
      items: [
        tx("EURUSD dan GBPUSD biasanya kuat, tetapi pernah turun sampai +0,05 pada September 2014, menjelang referendum Skotlandia.", "EURUSD and GBPUSD are usually strong, but fell to +0.05 in September 2014, before the Scottish referendum."),
        tx("EURUSD dan EURJPY jauh lebih labil: dari +0,92 pada 2015 sampai −0,26 pada Juli 2025.", "EURUSD and EURJPY are far less stable: from +0.92 in 2015 to −0.26 in July 2025."),
      ],
    },
    {
      kind: "p",
      text: tx(
        "Korelasi 60 hari terakhir, dihitung setiap hari, bisa jauh berbeda dari angka setahun. Penyebabnya bisa perbedaan kebijakan bank sentral, berita dalam negeri, atau krisis. Bandingkan periode pendek (20–60 hari) dengan periode panjang (setahun). Jika jauh berbeda, hubungan itu sedang berubah.",
        "The 60-day correlation, worked out daily, can differ a lot from the yearly one. The causes can be diverging central-bank policy, domestic news or a crisis. Compare a short period (20–60 days) with a long one (a year). If they're far apart, the link is changing.",
      ),
    },
    {
      kind: "steps",
      title: tx("Cara menghitung sendiri", "How to work it out yourself"),
      items: [
        tx("Ambil harga penutupan harian dua pair untuk tanggal yang sama, misalnya 60 hari.", "Take two pairs' daily closes for the same dates, 60 days say."),
        tx("Hitung perubahan persentase hariannya.", "Work out the daily percentage changes."),
        tx("Pakai fungsi CORREL di Excel atau Google Sheets pada dua kolom perubahan itu.", "Use CORREL in Excel or Google Sheets on the two change columns."),
      ],
    },
    {
      kind: "table",
      head: [tx("Pasangan", "Pairs"), tx("Dari harga mentah", "From raw prices"), tx("Dari perubahan harian", "From daily changes")],
      rows: [
        [tx("EURUSD dan EURJPY", "EURUSD and EURJPY"), tx("+0,83", "+0.83"), tx("+0,24", "+0.24")],
        [tx("EURUSD dan GBPNZD", "EURUSD and GBPNZD"), tx("−0,87", "−0.87"), tx("−0,28", "−0.28")],
      ],
      note: tx(
        "Jangan memakai harga mentah. Hasilnya bisa menyesatkan: dua harga yang kebetulan sama-sama turun selama setahun akan terlihat sangat berkorelasi, walaupun gerakan hariannya hampir tidak berhubungan. Contoh dari data setahun terakhir.",
        "Don't use raw prices. The result can mislead: two prices that both happened to fall over a year look highly correlated, even though their daily moves barely relate. An example from the last year's data.",
      ),
    },
    {
      kind: "table",
      head: [tx("Saran yang sering terdengar", "Common advice"), tx("Masalahnya", "The problem")],
      rows: [
        [
          tx("Hedging dengan pair berkorelasi negatif", "Hedging with negatively correlated pairs"),
          tx("Untung dan ruginya saling menutup, sedangkan spread dan swap dibayar dua kali. Untuk mengurangi risiko, lebih murah mengecilkan lot.", "Gains and losses cancel while spread and swap are paid twice. To cut risk, a smaller lot is cheaper."),
        ],
        [
          tx("Memakai pair kedua sebagai konfirmasi", "Using a second pair as confirmation"),
          tx("EURUSD dan GBPUSD sama-sama berisi USD. Keduanya naik bisa berarti satu hal saja: dolar melemah. Itu bukan dua bukti terpisah.", "EURUSD and GBPUSD both contain the USD. Both rising can mean just one thing: a weaker dollar. That's not two separate pieces of evidence."),
        ],
        [tx("Arbitrase dari selisih harga antar pair", "Arbitrage on price gaps between pairs"), tx("Selisih yang terlihat biasanya habis oleh spread dan biaya [4].", "Visible gaps are usually eaten by spread and costs [4].")],
        [tx("Masuk saat dua pair \"terpisah\", berharap kembali", "Entering when two pairs \"split\", hoping they rejoin"), tx("Korelasi tinggi tidak menjamin harganya akan kembali bertemu [4].", "High correlation doesn't guarantee the prices will meet again [4].")],
      ],
    },
    {
      kind: "points",
      title: tx("Kesalahan yang sering terjadi", "Common mistakes"),
      items: [
        tx("Menganggap banyak pair otomatis berarti diversifikasi.", "Assuming more pairs automatically means diversification."),
        tx("Memakai tabel korelasi lama tanpa mengecek ulang.", "Using an old correlation table without checking again."),
        tx("Menganggap korelasi sebagai sebab-akibat.", "Treating correlation as cause and effect."),
        tx("Mengandalkan korelasi saat krisis. Justru saat itulah banyak pair bergerak bersamaan [3].", "Relying on correlation in a crisis. That's exactly when many pairs move together [3]."),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Di Akun Demo TRY-REX", "In the TRY-REX Demo Account"),
      text: tx(
        "Akun Demo hanya mengizinkan satu posisi terbuka, jadi risiko ganda pada saat yang sama tidak bisa terjadi. Tetap berhati-hati dengan trade yang berurutan: rugi buy EURUSD lalu langsung buy GBPUSD sering berarti mengulang taruhan yang sama. Di akun broker yang mengizinkan banyak posisi, pakai checklist di bawah.",
        "The Demo Account allows only one open position, so doubled risk at the same moment can't happen. Still watch trades in a row: losing a EURUSD buy then straight away buying GBPUSD is often the same bet again. On broker accounts that allow many positions, use the checklist below.",
      ),
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx(
            "Kamu buy EURUSD, buy GBPUSD, dan buy AUDUSD, masing-masing dengan risiko 1%. Berapa risiko terburuknya?",
            "You buy EURUSD, GBPUSD and AUDUSD at 1% risk each. What's the worst case?",
          ),
          options: [tx("1%, karena pair-nya berbeda", "1%, because the pairs differ"), tx("Sekitar 3%, karena ketiganya menjual USD", "About 3%, because all three sell the USD"), tx("0%, karena saling melindungi", "0%, because they protect each other")],
          answer: 1,
          explain: tx(
            "Uraikan per mata uang: tiga kali menjual USD. Kerugian terburuk selalu dijumlahkan, dan dengan korelasi setinggi itu ketiganya sering rugi di hari yang sama.",
            "Break it down by currency: selling the USD three times. The worst case always adds up, and with correlations that high all three often lose on the same day.",
          ),
        },
        {
          scenario: tx(
            "Buy EURUSD dan sell USDCAD terlihat seperti satu buy dan satu sell. Apakah risikonya seimbang?",
            "Buying EURUSD and selling USDCAD look like one buy and one sell. Is the risk balanced?",
          ),
          options: [tx("Ya, buy dan sell saling menutup", "Yes, the buy and sell cancel out"), tx("Tidak, keduanya bertaruh dolar turun; naik-turun gabungannya 1,8", "No, both bet on a weaker dollar; their combined swing is 1.8")],
          answer: 1,
          explain: tx(
            "Sell USDCAD berarti menjual USD, sama seperti buy EURUSD. Naik-turun gabungannya 1,8, hampir dobel posisi.",
            "Selling USDCAD sells the USD, just like buying EURUSD. Their combined swing is 1.8, almost a doubled position.",
          ),
        },
        {
          scenario: tx(
            "Kamu menghitung korelasi EURUSD dan EURJPY dari harga penutupan mentah setahun dan mendapat +0,83. Apa yang salah?",
            "You work out the EURUSD–EURJPY correlation from a year of raw closes and get +0.83. What's wrong?",
          ),
          options: [tx("Tidak ada, angkanya benar", "Nothing, the number's right"), tx("Seharusnya dihitung dari perubahan harian; dari situ hasilnya hanya +0,24", "It should use daily changes; that gives only +0.24")],
          answer: 1,
          explain: tx(
            "Dua harga yang kebetulan bergerak searah dalam setahun terlihat sangat berkorelasi. Dari perubahan harian, angkanya +0,24.",
            "Two prices that happen to drift the same way over a year look highly correlated. From daily changes, the figure is +0.24.",
          ),
        },
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum menambah posisi", "Checklist before adding a position"),
      items: [
        tx("Semua posisi sudah diuraikan per mata uang", "Every position is broken down by currency"),
        tx("Tidak ada mata uang yang ditaruhkan dua kali tanpa sengaja", "No currency is bet twice by accident"),
        tx("Total risiko jika semua SL kena masih sesuai batas", "The total risk if every SL is hit is within the limit"),
        tx("Korelasi dicek dengan data terbaru", "The correlation is checked on recent data"),
        tx("Saya punya alasan terpisah untuk tiap posisi", "I have a separate reason for each position"),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Korelasi Pearson dari perubahan logaritmik penutupan harian (pukul 17.00 New York), 259 hari. \"Turun tajam\" berarti turun minimal satu simpangan baku. Naik-turun gabungan dihitung dengan tiap pair disamakan volatilitasnya. Angka ini sejalan dengan tiga alat korelasi publik [5][6][7], yang memakai periode dan sumber harga berbeda. Korelasi masa lalu tidak menjamin hubungan di masa depan.",
        "Pearson correlation of log changes in daily closes (17:00 New York), 259 days. \"Fell sharply\" means at least one standard deviation. The combined swing has each pair scaled to equal volatility. These figures agree with three public correlation tools [5][6][7], which use different periods and price sources. Past correlation doesn't guarantee the future link.",
      ),
    },
  ],
  sources: [
    { title: "Korelasi Pasangan Mata Uang", publisher: "KabarPialang", url: "https://kabarpialang.com/korelasi-pasangan-mata-uang-cara-membaca-koefisien-dan-menghindari-risiko-ganda/" },
    { title: "Korelasi Pair Forex (artikel broker)", publisher: "Maxco", url: "https://www.maxco.co.id/blog-id/edukasi/korelasi-pair-forex/" },
    { title: "Correlation", publisher: "ForexBrokerListing", url: "https://www.forexbrokerlisting.com/id/belajar/risk-management/correlation/" },
    { title: "Korelasi Pasangan Mata Uang dan Mitos Arbitrase", publisher: "Forex-Basics.com", url: "https://forex-basics.com/id/strategi/korelasi-pasangan-mata-uang-dan-mitos-arbitrase/" },
    { title: "Forex Correlation Matrix", publisher: "Tick and Pip", url: "https://tickandpip.com/tools/forex-correlation-matrix/" },
    { title: "FX Correlation", publisher: "72lab", url: "https://72lab.com/en/fx-correlation" },
    { title: "Forex Correlation Matrix", publisher: "ForexOp", url: "https://forexop.com/forex-correlation-matrix/" },
  ],
  sourcesNote: tx("Pembanding: DasarForex, Didimax, FinPip, dan FXTerminal.", "Also compared: DasarForex, Didimax, FinPip and FXTerminal."),
}

export const expectancy: Lesson = {
  slug: "expectancy",
  level: 3,
  minutes: 8,
  title: tx("Expectancy: apakah cara tradingmu menguntungkan?", "Expectancy: does your way of trading pay?"),
  summary: tx(
    "Rata-rata hasil per trade dalam R, setelah biaya, dan berapa banyak trade yang dibutuhkan sebelum angkanya bisa dipercaya.",
    "The average result per trade in R, after costs, and how many trades it takes before the figure can be trusted.",
  ),
  material: ["Materi Expectancy"],
  blocks: [
    {
      kind: "p",
      text: tx(
        "Expectancy adalah rata-rata hasil per trade jika kamu mengulang cara yang sama berkali-kali. Angka ini menjawab pertanyaan yang tidak bisa dijawab oleh win rate saja. Semua angka contoh adalah ilustrasi.",
        "Expectancy is the average result per trade if you repeat the same method many times. It answers what the win rate alone can't. Every example figure is an illustration.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Win rate tinggi bisa tetap rugi, dan win rate rendah bisa tetap untung.", "A high win rate can still lose, and a low one can still win."),
        tx("Expectancy menggabungkan seberapa sering kamu menang dengan seberapa besar untung dan ruginya.", "Expectancy combines how often you win with how big the wins and losses are."),
        tx("Hitung dalam R (kelipatan risiko awal), dan selalu setelah biaya.", "Work it out in R (multiples of the initial risk), and always after costs."),
        tx("20 sampai 50 trade belum cukup untuk membuktikan apa pun. Hasil sebanyak itu masih sangat dipengaruhi keberuntungan.", "20 to 50 trades prove nothing yet. That many results are still heavily down to luck."),
        tx("Expectancy positif tetap punya rentetan rugi. Ukuran risiko per trade yang menentukan apakah kamu bertahan.", "A positive expectancy still has losing streaks. Your risk per trade decides whether you survive them."),
      ],
    },
    {
      kind: "calc",
      title: tx("Rumus", "The formula"),
      lines: [
        tx("Expectancy = (win rate × rata-rata untung) − (loss rate × rata-rata rugi)", "Expectancy = (win rate × average win) − (loss rate × average loss)"),
        tx("Contoh: win rate 45%, rata-rata untung 1,5R, rata-rata rugi 1R", "Example: 45% win rate, average win 1.5R, average loss 1R"),
        tx("(0,45 × 1,5) − (0,55 × 1) = 0,675 − 0,55 = +0,125R per trade", "(0.45 × 1.5) − (0.55 × 1) = 0.675 − 0.55 = +0.125R per trade"),
      ],
      note: tx(
        "Jika risiko per trade US$20, artinya rata-rata +US$2,50 per trade. Dalam 100 trade, perkiraannya +12,5R, tetapi hasil nyatanya bisa jauh berbeda. Cara cepat: jumlahkan semua hasil dalam R, lalu bagi dengan jumlah trade. Hasilnya sama. Trade yang impas tetap dihitung [1].",
        "At US$20 risk per trade, that's +US$2.50 per trade on average. Over 100 trades the estimate is +12.5R, but the real result can be very different. A quick way: add up every result in R and divide by the number of trades. Same answer. Break-even trades still count [1].",
      ),
    },
    { kind: "related", slugs: ["risk-reward"] },
    { kind: "heading", text: tx("Mengapa win rate saja menipu", "Why the win rate alone misleads") },
    {
      kind: "table",
      head: [tx("Trader", "Trader"), tx("Win rate", "Win rate"), tx("Rata-rata untung", "Average win"), tx("Rata-rata rugi", "Average loss"), tx("Expectancy", "Expectancy")],
      rows: [
        [tx("A", "A"), tx("80%", "80%"), tx("0,5R", "0.5R"), tx("3R", "3R"), tx("−0,20R", "−0.20R")],
        [tx("B", "B"), tx("60%", "60%"), tx("1R", "1R"), tx("1R", "1R"), tx("+0,20R", "+0.20R")],
        [tx("C", "C"), tx("40%", "40%"), tx("2R", "2R"), tx("1R", "1R"), tx("+0,20R", "+0.20R")],
        [tx("D", "D"), tx("30%", "30%"), tx("2R", "2R"), tx("1R", "1R"), tx("−0,10R", "−0.10R")],
      ],
      note: tx(
        "Trader A menang 8 dari 10 kali, tetapi uangnya habis pelan-pelan. Pola ini sering terjadi pada trader yang cepat mengambil untung kecil dan membiarkan rugi membesar. Trader B dan C punya hasil yang sama dengan cara yang sangat berbeda.",
        "Trader A wins 8 times in 10 yet slowly runs out of money. It's common in traders who take small profits fast and let losses grow. Traders B and C get the same result in very different ways.",
      ),
    },
    {
      kind: "table",
      head: [tx("Rasio untung : rugi", "Win : loss ratio"), tx("Win rate minimal untuk impas", "Break-even win rate")],
      rows: [
        [tx("1 : 1", "1 : 1"), tx("50%", "50%")],
        [tx("1,5 : 1", "1.5 : 1"), tx("40%", "40%")],
        [tx("2 : 1", "2 : 1"), tx("33,3%", "33.3%")],
        [tx("3 : 1", "3 : 1"), tx("25%", "25%")],
      ],
      note: tx(
        "Win rate impas = 1 ÷ (1 + rasio untung terhadap rugi), sebelum biaya. Dengan rasio 1 : 2, kamu cukup benar satu dari tiga kali untuk impas. Tetapi target yang lebih jauh juga lebih jarang tercapai. Memasang target 1 : 3 tidak otomatis menaikkan expectancy.",
        "Break-even win rate = 1 ÷ (1 + the win-to-loss ratio), before costs. At 1 : 2 you only need to be right one time in three to break even. But a further target is also reached less often. A 1 : 3 target doesn't raise expectancy by itself.",
      ),
    },
    { kind: "heading", text: tx("Biaya bisa membalik hasil", "Costs can flip the result") },
    {
      kind: "table",
      head: [tx("Stop loss", "Stop loss"), tx("Biaya dalam R", "Cost in R"), tx("Expectancy kotor", "Gross expectancy"), tx("Expectancy bersih", "Net expectancy")],
      rows: [
        [tx("5 pip", "5 pips"), tx("0,20R", "0.20R"), tx("+0,125R", "+0.125R"), tx("−0,075R", "−0.075R")],
        [tx("10 pip", "10 pips"), tx("0,10R", "0.10R"), tx("+0,125R", "+0.125R"), tx("+0,025R", "+0.025R")],
        [tx("30 pip", "30 pips"), tx("0,03R", "0.03R"), tx("+0,125R", "+0.125R"), tx("+0,09R", "+0.09R")],
      ],
      note: tx(
        "Contoh dengan biaya total 1 pip per trade: biaya yang sama terasa lebih berat jika stop loss-nya sempit. Jika hasil di jurnalmu sudah memperhitungkan spread, jangan menguranginya lagi [2].",
        "With 1 pip of total cost per trade: the same cost weighs more when the stop is tight. If your journal's results already include the spread, don't subtract it again [2].",
      ),
    },
    { kind: "heading", text: tx("Menghitung dari jurnal", "Working it out from a journal") },
    {
      kind: "calc",
      title: tx("Contoh 20 trade dalam R", "Example: 20 trades in R"),
      lines: [
        tx("−1, +2, −1, −1, +1,5, −1, +2, −1, 0, +2, −1, −1, +1,8, −1, +2, −1, −1, +2, −0,5, +1", "−1, +2, −1, −1, +1.5, −1, +2, −1, 0, +2, −1, −1, +1.8, −1, +2, −1, −1, +2, −0.5, +1"),
        tx("Menang / kalah / impas: 8 / 11 / 1", "Wins / losses / break-even: 8 / 11 / 1"),
        tx("Rata-rata untung +1,79R, rata-rata rugi −0,95R, total +3,8R", "Average win +1.79R, average loss −0.95R, total +3.8R"),
        tx("Expectancy +0,19R per trade; tanpa 2 trade terbaik −0,01R", "Expectancy +0.19R per trade; without the best 2 trades −0.01R"),
      ],
      note: tx(
        "Hasilnya positif, tetapi dua trade terbaik menyumbang semuanya. Rentang kemungkinan expectancy yang sebenarnya masih sangat lebar, sekitar −0,4R sampai +0,8R. Jadi 20 trade ini belum membuktikan cara tradingnya menguntungkan.",
        "It's positive, but the best two trades make all of it. The range for the true expectancy is still very wide, about −0.4R to +0.8R. So these 20 trades don't prove the method pays yet.",
      ),
    },
    { kind: "heading", text: tx("Berapa banyak trade yang cukup?", "How many trades are enough?") },
    {
      kind: "table",
      head: [tx("Jumlah trade", "Trades"), tx("Sistem bagus (+0,125R) tapi hasilnya rugi", "Good system (+0.125R) showing a loss"), tx("Sistem tanpa keunggulan (0R) tapi terlihat untung", "No-edge system (0R) showing a profit")],
      rows: [
        [tx("20", "20"), tx("25%", "25%"), tx("40%", "40%")],
        [tx("50", "50"), tx("20%", "20%"), tx("44%", "44%")],
        [tx("100", "100"), tx("13%", "13%"), tx("46%", "46%")],
        [tx("200", "200"), tx("7%", "7%"), tx("47%", "47%")],
        [tx("500", "500"), tx("1%", "1%"), tx("48%", "48%")],
      ],
      note: tx(
        "Dihitung dari peluang, dengan rasio untung 1,5R dan rugi 1R. Dalam simulasi 30 trader dengan cara yang persis sama (+0,125R), setelah 100 trade ada yang +40R dan ada yang −2,5R. Perbedaannya hanya keberuntungan.",
        "Worked out from probabilities, with wins of 1.5R and losses of 1R. In a simulation of 30 traders using exactly the same method (+0.125R), after 100 trades one was at +40R and another at −2.5R. The only difference was luck.",
      ),
    },
    {
      kind: "points",
      items: [
        tx("Setelah 50 trade, sistem yang bagus masih punya peluang 1 dari 5 untuk terlihat rugi.", "After 50 trades a good system still has a 1-in-5 chance of showing a loss."),
        tx(
          "Sistem yang sebenarnya impas sering terlihat untung, berapa pun jumlah trade-nya. Yang mengecil seiring waktu adalah rata-rata untungnya per trade, jadi perhatikan angka itu, bukan hanya plus atau minusnya.",
          "A system that really breaks even often looks profitable, however many trades. What shrinks over time is its average profit per trade, so watch that, not just plus or minus.",
        ),
      ],
    },
    {
      kind: "table",
      head: [tx("Jumlah trade", "Trades"), tx("Gunakan untuk", "Use it for")],
      rows: [
        [tx("Di bawah 30", "Under 30"), tx("Mengecek disiplin dan kesalahan, bukan menilai strategi", "Checking discipline and mistakes, not judging the strategy")],
        [tx("30–100", "30–100"), tx("Perkiraan kasar. Cukup untuk menemukan cara yang jelas buruk", "A rough estimate. Enough to spot a clearly bad method")],
        [tx("100–300", "100–300"), tx("Mulai bisa dipakai, jika aturannya tidak berubah", "Starting to be usable, if the rules don't change")],
        [tx("Di atas 300", "Over 300"), tx("Lebih bisa dipercaya, terutama jika mencakup kondisi pasar berbeda", "More trustworthy, especially across different market conditions")],
      ],
      note: tx("Tidak ada angka ajaib [1]. Makin kecil keunggulannya, makin banyak trade yang dibutuhkan untuk membuktikannya.", "There's no magic number [1]. The smaller the edge, the more trades it takes to prove it."),
    },
    { kind: "heading", text: tx("Rentetan rugi itu normal", "Losing streaks are normal") },
    {
      kind: "table",
      head: [tx("Win rate", "Win rate"), tx("Biasanya", "Typically"), tx("1 dari 10 kasus", "1 case in 10")],
      rows: [
        [tx("30%", "30%"), tx("10 kali berturut-turut", "10 in a row"), tx("15 kali atau lebih", "15 or more")],
        [tx("40%", "40%"), tx("7 kali", "7"), tx("11 kali atau lebih", "11 or more")],
        [tx("50%", "50%"), tx("6 kali", "6"), tx("8 kali atau lebih", "8 or more")],
        [tx("60%", "60%"), tx("4 kali", "4"), tx("6 kali atau lebih", "6 or more")],
      ],
      note: tx(
        "Perkiraan rentetan rugi terpanjang dalam 100 trade, dari simulasi. Dengan win rate 40%, rugi 7 kali berturut-turut adalah hal biasa. Dengan risiko 1% per trade, itu sekitar 7% modal. Dengan risiko 10%, modalmu tinggal kurang dari setengah. Position sizing tidak bisa memperbaiki expectancy negatif; mengubah ukuran lot hanya mengubah seberapa cepat kamu rugi [3].",
        "The estimated longest losing streak in 100 trades, from simulation. At a 40% win rate, 7 losses in a row are ordinary. At 1% risk per trade that's about 7% of capital. At 10% risk, less than half your capital is left. Position sizing can't fix a negative expectancy; changing the lot only changes how fast you lose [3].",
      ),
    },
    {
      kind: "points",
      title: tx("Cara meningkatkan expectancy", "How to raise expectancy"),
      items: [
        tx("Hentikan kebocoran dulu. Cari trade yang melanggar rencana, lalu hitung expectancy tanpa trade itu.", "Stop the leaks first. Find trades that broke the plan, then work out expectancy without them."),
        tx("Jangan biarkan rugi melebihi −1R. Menjauhkan stop loss langsung merusak angka ini.", "Don't let a loss go past −1R. Moving the stop away wrecks this number straight away."),
        tx("Pisahkan per setup, pair, dan sesi. Satu setup yang buruk bisa menutupi setup yang bagus.", "Split by setup, pair and session. One bad setup can hide a good one."),
        tx("Kurangi biaya. Pilih pair dengan spread kecil dan hindari stop loss yang terlalu sempit.", "Cut costs. Choose pairs with small spreads and avoid stops that are too tight."),
        tx("Ubah satu hal dalam satu waktu, lalu kumpulkan data lagi.", "Change one thing at a time, then gather data again."),
      ],
    },
    {
      kind: "callout",
      tone: "warning",
      title: tx("Hati-hati saat memilah data", "Careful when slicing the data"),
      text: tx("Jika kamu mencoba 20 cara memilah, satu di antaranya bisa terlihat bagus hanya karena kebetulan [4].", "If you try 20 ways of slicing, one of them can look good by chance alone [4]."),
    },
    {
      kind: "table",
      head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
      rows: [
        [tx("Hanya mengejar win rate", "Chasing the win rate only"), tx("Lihat expectancy dan rata-rata rugi", "Look at expectancy and the average loss")],
        [tx("Memakai rasio yang direncanakan", "Using the planned ratio"), tx("Pakai hasil yang benar-benar terjadi", "Use what actually happened")],
        [tx("Tidak menghitung trade impas atau trade \"coba-coba\"", "Leaving out break-even or \"test\" trades"), tx("Masukkan semua trade", "Count every trade")],
        [tx("Menaikkan lot setelah 20 trade bagus", "Raising the lot after 20 good trades"), tx("Tunggu data lebih banyak, risiko tetap kecil", "Wait for more data, keep risk small")],
        [tx("Mengganti strategi setelah 5 kali rugi", "Changing strategy after 5 losses"), tx("Bandingkan dengan rentetan rugi yang normal", "Compare with a normal losing streak")],
        [tx("Mencampur beberapa strategi", "Mixing several strategies"), tx("Hitung masing-masing terpisah", "Work each out separately")],
      ],
    },
    {
      kind: "steps",
      title: tx("Latihan dengan Akun Demo TRY-REX", "Practice in the TRY-REX Demo Account"),
      items: [
        tx("Setiap selesai trade, catat hasilnya dalam R: untung atau rugi dibagi risiko awal.", "After every trade, note the result in R: profit or loss divided by the initial risk."),
        tx("Pakai satu setup dan aturan yang sama sampai minimal 30 trade.", "Use one setup and the same rules for at least 30 trades."),
        tx("Hitung expectancy, lalu hitung lagi tanpa dua trade terbaik.", "Work out expectancy, then again without the best two trades."),
        tx("Hitung juga khusus trade yang sesuai rencana. Bandingkan dengan yang melanggar.", "Also work it out for on-plan trades only. Compare with the ones that broke the plan."),
      ],
    },
    {
      kind: "p",
      text: tx(
        "Skor Disiplin menilai prosesmu, sedangkan expectancy menilai hasil rata-ratanya. Untuk jumlah trade yang masih sedikit, Disiplin adalah ukuran yang lebih bisa dipercaya.",
        "The Disiplin score judges your process; expectancy judges the average result. With only a few trades so far, Disiplin is the more trustworthy measure.",
      ),
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx(
            "Win rate-mu 80%, tetapi rata-rata untung 0,5R dan rata-rata rugi 3R. Bagaimana hasilnya dalam jangka panjang?",
            "Your win rate is 80%, but the average win is 0.5R and the average loss 3R. What happens in the long run?",
          ),
          options: [tx("Untung, karena sering menang", "Profit, because you win often"), tx("Rugi: (0,8 × 0,5) − (0,2 × 3) = −0,20R per trade", "Loss: (0.8 × 0.5) − (0.2 × 3) = −0.20R per trade"), tx("Impas", "Break-even")],
          answer: 1,
          explain: tx(
            "Expectancy menggabungkan seberapa sering dan seberapa besar. Mengambil untung kecil dan membiarkan rugi membesar menghabiskan uang pelan-pelan, walaupun sering menang.",
            "Expectancy combines how often with how big. Taking small profits and letting losses grow drains money slowly, even with frequent wins.",
          ),
        },
        {
          scenario: tx(
            "Setelah 20 trade, expectancy-mu +0,19R. Tanpa dua trade terbaik, hasilnya −0,01R. Apa kesimpulannya?",
            "After 20 trades your expectancy is +0.19R. Without the best two, it's −0.01R. What's the conclusion?",
          ),
          options: [tx("Strategi terbukti menguntungkan, naikkan lot", "The strategy is proven, raise the lot"), tx("Belum terbukti; dua trade menyumbang semuanya, lanjutkan dengan risiko kecil", "Not proven yet; two trades make all of it, carry on with small risk")],
          answer: 1,
          explain: tx(
            "20 trade masih sangat dipengaruhi keberuntungan, dan rentang expectancy sebenarnya masih sekitar −0,4R sampai +0,8R. Kumpulkan data lebih banyak dengan aturan yang sama.",
            "20 trades are still heavily down to luck, and the true expectancy's range is still about −0.4R to +0.8R. Gather more data with the same rules.",
          ),
        },
        {
          scenario: tx(
            "Win rate-mu 40% dan kamu baru rugi 7 kali berturut-turut. Apa yang sebaiknya dilakukan?",
            "Your win rate is 40% and you've just lost 7 in a row. What should you do?",
          ),
          options: [tx("Ganti strategi sekarang juga", "Switch strategy right now"), tx("Bandingkan dengan rentetan rugi normal: 7 kali biasa untuk win rate 40%; cek dulu apakah ada pelanggaran rencana", "Compare with a normal streak: 7 is typical at 40%; first check for plan breaches")],
          answer: 1,
          explain: tx(
            "Dengan win rate 40%, rugi 7 kali berturut-turut adalah hal biasa dalam 100 trade. Dengan risiko 1% per trade, itu sekitar 7% modal: bisa ditahan. Cari kebocoran, jangan langsung mengganti cara.",
            "At a 40% win rate, 7 losses in a row are ordinary over 100 trades. At 1% risk per trade that's about 7% of capital: survivable. Look for leaks; don't switch methods straight away.",
          ),
        },
      ],
    },
    {
      kind: "points",
      title: tx("Checklist menilai cara tradingmu", "Checklist for judging your trading"),
      items: [
        tx("Semua trade tercatat dalam R, termasuk yang impas", "Every trade is recorded in R, break-evens included"),
        tx("Biaya sudah dihitung, dan hanya satu kali", "Costs are counted, and only once"),
        tx("Datanya dari satu strategi dengan aturan yang sama", "The data is from one strategy with the same rules"),
        tx("Hasilnya tetap positif tanpa dua trade terbaik", "It stays positive without the best two trades"),
        tx("Jumlah trade cukup untuk kesimpulan yang saya ambil", "There are enough trades for my conclusion"),
        tx("Saya siap menghadapi rentetan rugi yang normal", "I'm ready for a normal losing streak"),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Tabel jumlah trade memakai distribusi binomial. Rentetan rugi memakai simulasi 50.000 kali 100 trade. Rentang expectancy jurnal memakai 1,96 kali standar error. Semuanya menganggap tiap trade tidak saling memengaruhi, padahal di pasar nyata tidak selalu begitu.",
        "The trades table uses the binomial distribution. Losing streaks use a simulation of 50,000 runs of 100 trades. The journal's expectancy range uses 1.96 standard errors. All assume trades don't affect each other, which isn't always true in real markets.",
      ),
    },
  ],
  sources: [
    { title: "Rumus Expectancy Trading", publisher: "Forex-Basics.com", url: "https://forex-basics.com/id/manajemen-risiko/rumus-expectancy-trading/" },
    { title: "Expectancy Trading Forex", publisher: "DasarForex", url: "https://dasarforex.top/tips/expectancy-trading-forex-cara-mengukur-edge-di-luar-win-rate/" },
    { title: "Expectancy Calculator", publisher: "ForexBrokerListing", url: "https://www.forexbrokerlisting.com/id/alat/expectancy-calculator/" },
    { title: "Variance and Sample Size", publisher: "Markitel", url: "https://markitel.com/academy/quantitative-methods/expectancy-edge-and-sample-size/variance-and-sample-size" },
    { title: "Trading Systems Handbook (patokan jumlah trade)", publisher: "ReignEdge", url: "https://www.reignedge.com/library/trading-systems-handbook" },
    { title: "Trading Expectancy (patokan jumlah trade, uji tanpa trade terbaik)", publisher: "Chartding", url: "https://www.chartding.com/learn/trading-expectancy.html" },
    { title: "Trading Expectancy (rentang ketidakpastian dan rentetan rugi)", publisher: "ClearTape", url: "https://cleartape.ai/learn/trading-expectancy" },
  ],
  sourcesNote: tx(
    "Pembanding: Didimax (2 artikel), FXDark, Tradinguang, Tradelyze, FintechEdge, Trading Compendium, EdgeTR, LiquidityScan, Traders Second Brain, Trading Probability, dan RuangInvest.",
    "Also compared: Didimax (2 articles), FXDark, Tradinguang, Tradelyze, FintechEdge, Trading Compendium, EdgeTR, LiquidityScan, Traders Second Brain, Trading Probability and RuangInvest.",
  ),
}
