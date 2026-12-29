import type { Block, Lesson, Source, Text } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi Fibonacci per Level" (in two parts: retracement, extension)
// and "Materi Supply dan Demand per Pola" (Data Learn 101, Level 4). Test
// figures are the handouts', copied exactly; each level's and pattern's two
// real charts come from lib/learn/examples.json, found with the handout's
// method. The Fibonacci handout's "garis biru" A–B swing is drawn in the
// theme's blue-grey; the level in amber.

const h = (id: string, en: string) => tx(id, en)
const HEAD = [tx("Bagian", "Part"), tx("Penjelasan", "Detail")]
function item(name: string, title: Text, line: Text, rows: [Text, Text][], watch: Text) {
  const blocks: Block[] = [
    { kind: "sketch", name },
    { kind: "table", head: HEAD, rows },
    { kind: "example", ids: [`${name}-a`, `${name}-b`] },
    { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: watch },
  ]
  return { title, summary: line, blocks }
}

const FIB_SOURCES: Source[] = [
  { title: "Panduan Cara Pakai Fibonacci Retracement", publisher: "Didimax", url: "https://didimax.co.id/pusat-edukasi-gratis-id/panduan-cara-pakai-fibonacci-retracement-untuk-trading-forex-52345" },
  { title: "Cara Menggunakan Fibonacci Retracement", publisher: "HSB Investasi", url: "https://blog.hsb.co.id/trading/cara-menggunakan-fibonacci-retracement-2/" },
  { title: "Cara Memakai Fibonacci Retracement", publisher: "Maxco", url: "https://www.maxco.co.id/blog-id/cara-memakai-fibonacci-retracement/" },
  { title: "Fibonacci Retracement", publisher: "Metavulus", url: "https://metavulus.id/blog/fibonacci-retracement-cara-pakai" },
  { title: "Fibonacci Retracement", publisher: "Bitsgap", url: "https://bitsgap.com/id/akademi/indikator-teknikal/fibonacci-retracement" },
  { title: "Apa Itu Fibonacci Extension", publisher: "Didimax", url: "https://www.didimax.co.id/pusat-edukasi-gratis-id/apa-itu-fibonacci-extension--44465" },
  { title: "Fibonacci Extensions Explained", publisher: "Elite Forex Trading", url: "https://eliteforextrading.com/fibonacci-extensions-explained/" },
]
const FIB_NOTE = tx(
  "Pembanding: EsaFX. Empat link tidak terbaca, jadi tidak dipakai: JavaFX, ForexIMF, Forex for Starters, dan Investopedia.",
  "Also compared: EsaFX. Four links couldn't be read, so they weren't used: JavaFX, ForexIMF, Forex for Starters and Investopedia.",
)
const FIB_MATERIAL = "Materi Fibonacci per Level"
const FIB_METHOD: Block = {
  kind: "callout",
  tone: "note",
  title: tx("Sumber dan metode", "Sources and method"),
  text: tx(
    "Data: harga historis 9 pair TRY-REX, 2011 sampai Desember 2026. Hari dimulai pukul 17.00 New York. Komputer mencari titik A yang sudah terkonfirmasi, lalu memakai puncak atau lembah terjauh sejauh ini sebagai B, tanpa melihat harga sesudahnya. Panjang AB minimal 6 kali rata-rata rentang candle di H4 dan 10 kali di H1. Level biasa adalah level yang berjarak lebih dari 3 poin persen dari level Fibonacci. Extension diuji pada koreksi sedalam 30% sampai 80%. Spread belum dihitung. Batasannya: uji ini menilai level yang berdiri sendiri; aturan memilih A dan B yang berbeda bisa memberi angka sedikit berbeda.",
    "Data: historical prices of TRY-REX's 9 pairs, 2011 to December 2026. Days start at 17:00 New York. A computer finds a confirmed point A, then uses the furthest peak or trough so far as B, without looking at later prices. AB is at least 6 times the average candle range on H4 and 10 times on H1. An ordinary level is one more than 3 percentage points from a Fibonacci level. Extensions were tested on corrections 30% to 80% deep. Spread not counted. Limits: this tests levels on their own; other rules for choosing A and B can give slightly different figures.",
  ),
}
const READ_FIB = (ext: boolean): Block => ({
  kind: "callout",
  tone: "note",
  title: tx("Cara membaca halaman level", "How to read a level page"),
  text: ext
    ? tx(
        "Dalam uji ini, stop loss ada di titik C. \"Tercapai\" berarti harga sampai ke level sebelum kembali menembus C, dihitung sejak harga melewati B. Garis biru-abu adalah pergerakan A ke B, dan garis amber adalah level yang dibahas. Peluang acak adalah hasil yang diharapkan jika harga bergerak tanpa memedulikan level sama sekali.",
        "In this test the stop is at point C. \"Reached\" means price got to the level before going back through C, counted from when price passed B. The blue-grey line is the A-to-B move, and the amber line is the level in question. The random chance is what you'd expect if price ignored the level entirely.",
      )
    : tx(
        "Setiap level punya dua contoh nyata H4. Garis biru-abu adalah pergerakan A ke B, dan garis amber adalah level yang dibahas. Contohnya dipilih setelah kejadian supaya mudah dipelajari; untuk menilai peluangnya, lihat baris Hasil uji. Peluang acak adalah hasil yang diharapkan jika harga bergerak tanpa memedulikan level sama sekali.",
        "Each level has two real H4 examples. The blue-grey line is the A-to-B move, and the amber line is the level in question. The examples were chosen after the fact to make them easy to study; to judge the odds, use the Hasil uji row. The random chance is what you'd expect if price ignored the level entirely.",
      ),
})
const RET = {
  type: tx("Jenis", "Type"),
  conf: tx("Konfirmasi", "Confirmation"),
  sl: tx("Stop loss umum", "Usual stop loss"),
  tp: tx("Target pertama", "First target"),
  rr: tx("Risiko : hasil", "Risk : reward"),
  test: tx("Hasil uji H4", "H4 test result"),
}
const CONF = h("Reaksi harga di level, misalnya candle penolakan yang sudah ditutup", "A price reaction at the level, such as a closed rejection candle")
const SLA = h("Di luar titik A, atau di luar level berikutnya jika ingin lebih dekat", "Beyond point A, or beyond the next level for a closer stop")
const TPB = h("Titik B", "Point B")
const ret = (key: string, title: Text, line: Text, type: Text, rr: Text, test: Text, watch: Text) =>
  item(`fib-${key}`, title, line, [[RET.type, type], [RET.conf, CONF], [RET.sl, SLA], [RET.tp, TPB], [RET.rr, rr], [RET.test, test]], watch)

const retracements = [
  ret("236", tx("Retracement 23,6%", "23.6% retracement"), tx("Koreksi ringan. Tren biasanya sedang kuat, sehingga harga hanya mundur sedikit.", "A light correction. The trend is usually strong, so price only pulls back a little."), h("Koreksi ringan", "Light correction"), h("1 : 0,31 (stop loss di A, target di B)", "1 : 0.31 (stop at A, target at B)"), h("Kembali ke B sebelum menembus A: 76,5% dari 4.266 sentuhan. Peluang acak: 76,4%", "Back to B before breaking A: 76.5% of 4,266 touches. Random chance: 76.4%"), tx("Peluang kembalinya terlihat tinggi, tetapi hanya karena B sudah dekat. Untungnya juga jauh lebih kecil dari risikonya.", "The chance of a return looks high, but only because B is close. The profit is also far smaller than the risk.")),
  ret("382", tx("Retracement 38,2%", "38.2% retracement"), tx("Koreksi sedang. Sering dipakai sebagai batas awal area entry.", "A moderate correction. Often used as the start of the entry area."), h("Koreksi sedang", "Moderate correction"), h("1 : 0,62 (stop loss di A, target di B)", "1 : 0.62 (stop at A, target at B)"), h("Kembali ke B sebelum menembus A: 61,6% dari 2.869 sentuhan. Peluang acak: 61,8%", "Back to B before breaking A: 61.6% of 2,869 touches. Random chance: 61.8%"), tx("Banyak trader memakai 38,2% sampai 61,8% sebagai satu zona [4], bukan menunggu harga tepat di satu garis.", "Many traders treat 38.2% to 61.8% as one zone [4], rather than waiting for price at one exact line.")),
  ret("500", tx("Retracement 50%", "50% retracement"), tx("Koreksi separuh. Ini bukan rasio Fibonacci, tetapi tetap dipakai karena koreksi setengah jalan sering terjadi [5].", "A half-way correction. It isn't a Fibonacci ratio, but it's used because half-way pullbacks are common [5]."), h("Koreksi separuh", "Half-way correction"), h("1 : 1 (stop loss di A, target di B)", "1 : 1 (stop at A, target at B)"), h("Kembali ke B sebelum menembus A: 49,6% dari 2.045 sentuhan. Peluang acak: 50,0%", "Back to B before breaking A: 49.6% of 2,045 touches. Random chance: 50.0%"), tx("Di level ini jarak ke A dan ke B sama. Hasilnya benar-benar seperti lempar koin.", "At this level A and B are equally far. The result really is like a coin toss.")),
  ret("618", tx("Retracement 61,8%", "61.8% retracement"), tx("Dikenal sebagai golden ratio dan paling banyak diperhatikan trader [2].", "Known as the golden ratio and the level traders watch most [2]."), h("Koreksi dalam", "Deep correction"), h("1 : 1,62 (stop loss di A, target di B)", "1 : 1.62 (stop at A, target at B)"), h("Kembali ke B sebelum menembus A: 37,5% dari 1.431 sentuhan. Peluang acak: 38,2%", "Back to B before breaking A: 37.5% of 1,431 touches. Random chance: 38.2%"), tx("Rasio untungnya bagus, tetapi lebih sering gagal. Terkenal bukan berarti lebih akurat.", "The reward ratio is good, but it fails more often. Famous doesn't mean more accurate.")),
  ret("786", tx("Retracement 78,6%", "78.6% retracement"), tx("Koreksi sangat dalam. Harga hampir kembali ke titik awal.", "A very deep correction. Price nearly returns to its start."), h("Koreksi sangat dalam", "Very deep correction"), h("1 : 3,67 (stop loss di A, target di B)", "1 : 3.67 (stop at A, target at B)"), h("Kembali ke B sebelum menembus A: 21,5% dari 846 sentuhan. Peluang acak: 21,4%", "Back to B before breaking A: 21.5% of 846 touches. Random chance: 21.4%"), tx("Jika level ini ditembus dengan jelas, swing-nya biasanya dianggap gagal [5]. Jangan terus menambah posisi.", "If this level breaks clearly, the swing is usually seen as failed [5]. Don't keep adding to the position.")),
]
const EXT = { use: tx("Dipakai saat", "Used when"), where: tx("Letak", "Where"), sl: tx("Stop loss umum", "Usual stop loss"), test: tx("Hasil uji H4", "H4 test result") }
const ext = (key: string, title: Text, line: Text, where: Text, test: Text, watch: Text) =>
  item(`fib-${key}`, title, line, [[EXT.use, h("Harga sudah melewati B lagi setelah koreksi", "Price has passed B again after a correction")], [EXT.where, where], [EXT.sl, h("Di luar titik C", "Beyond point C")], [EXT.test, test]], watch)
const extensions = [
  ext("1272", tx("Extension 127,2%", "127.2% extension"), tx("Target pertama setelah harga melewati titik B.", "The first target after price passes B."), h("A ditambah 127,2% panjang AB (dikurangi pada tren turun)", "A plus 127.2% of AB (minus in a downtrend)"), h("Tercapai sebelum kembali ke C: 65% dari 1.629 swing. Peluang acak: 63%", "Reached before going back to C: 65% of 1,629 swings. Random chance: 63%"), tx("Sering tercapai, tetapi jaraknya dari B hanya 27,2% panjang AB. Bandingkan dulu dengan jarak stop loss ke C.", "Often reached, but it's only 27.2% of AB beyond B. Compare it with the stop's distance to C first.")),
  ext("1618", tx("Extension 161,8%", "161.8% extension"), tx("Target extension yang paling populer.", "The most popular extension target."), h("A ditambah 161,8% panjang AB (dikurangi pada tren turun)", "A plus 161.8% of AB (minus in a downtrend)"), h("Tercapai sebelum kembali ke C: 44% dari 1.629 swing. Peluang acak: 43%", "Reached before going back to C: 44% of 1,629 swings. Random chance: 43%"), tx("Lebih sering tidak tercapai. Sebagian trader menutup separuh posisi di 127,2%, lalu membiarkan sisanya.", "More often not reached. Some traders close half at 127.2% and let the rest run.")),
  ext("2618", tx("Extension 261,8%", "261.8% extension"), tx("Target jauh untuk tren yang sangat kuat.", "A far target for a very strong trend."), h("A ditambah 261,8% panjang AB (dikurangi pada tren turun)", "A plus 261.8% of AB (minus in a downtrend)"), h("Tercapai sebelum kembali ke C: 22% dari 1.629 swing. Peluang acak: 23%", "Reached before going back to C: 22% of 1,629 swings. Random chance: 23%"), tx("Hanya sekitar 1 dari 5 yang sampai. Jangan jadikan ini satu-satunya target.", "Only about 1 in 5 get there. Don't make it your only target.")),
]

const FIB_MISTAKES: Block = {
  kind: "table",
  head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
  rows: [
    [h("Menggeser A dan B sampai levelnya cocok", "Moving A and B until a level fits"), h("Tetapkan sebelum koreksi terjadi", "Fix them before the correction")],
    [h("Menarik dari arah yang salah", "Drawing it the wrong way"), h("Selalu dari awal ke akhir pergerakan", "Always from the start of the move to its end")],
    [h("Masuk hanya karena harga menyentuh garis", "Entering just because price touched a line"), h("Tunggu reaksi dan alasan lain", "Wait for a reaction and another reason")],
    [h("Menambah posisi di setiap level", "Adding at every level"), h("Tentukan total risiko sejak awal", "Set the total risk from the start")],
    [h("Tertukar antara extension dan projection", "Mixing up extension and projection"), h("Cek apakah alatnya memakai dua atau tiga titik", "Check whether the tool uses two or three points")],
  ],
}

export const fibRetracement: Lesson = {
  slug: "fibonacci-retracement",
  level: 4,
  minutes: 9,
  title: tx("Fibonacci retracement per level", "Fibonacci retracement, level by level"),
  summary: tx(
    "Dari mana angkanya, cara menarik A ke B, lima level koreksi dengan contoh nyata, dan apakah levelnya lebih kuat dari level biasa.",
    "Where the numbers come from, drawing A to B, five correction levels with real examples, and whether they beat ordinary levels.",
  ),
  material: [FIB_MATERIAL],
  blocks: [
    {
      kind: "p",
      text: tx(
        "Fibonacci adalah alat untuk membagi satu pergerakan harga menjadi beberapa level. Retracement dipakai untuk memperkirakan area koreksi. Extension dipakai untuk memperkirakan target setelah tren berlanjut.",
        "Fibonacci is a tool for dividing one price move into levels. Retracement estimates where a correction might stop. Extension estimates targets after the trend carries on.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Kamu hanya butuh dua titik: A (awal pergerakan) dan B (akhir pergerakan). Levelnya dihitung otomatis.", "You only need two points: A (the move's start) and B (its end). The levels are worked out for you."),
        tx("Level Fibonacci adalah area perhatian, bukan tempat harga pasti berbalik [1].", "Fibonacci levels are areas to watch, not places where price is sure to turn [1]."),
        tx("Dalam uji di 9 pair, harga memantul di level Fibonacci sama seringnya dengan di level biasa, sekitar 49%.", "In a test on 9 pairs, price bounced at Fibonacci levels as often as at ordinary levels, about 49%."),
        tx("Manfaat utamanya adalah membantu menyusun rencana: di mana masuk, di mana salah, dan di mana target.", "Its main use is planning: where to enter, where you're wrong, and where the target is."),
      ],
    },
    { kind: "related", slugs: ["pullback-retest"] },
    {
      kind: "table",
      head: [tx("Level", "Level"), tx("Asalnya", "Origin"), tx("Contoh", "Example")],
      rows: [
        [h("61,8%", "61.8%"), h("Dibagi angka berikutnya", "Divided by the next number"), h("34 ÷ 55 = 0,618", "34 ÷ 55 = 0.618")],
        [h("38,2%", "38.2%"), h("Dibagi angka dua posisi setelahnya", "Divided by the number two places on"), h("34 ÷ 89 = 0,382", "34 ÷ 89 = 0.382")],
        [h("23,6%", "23.6%"), h("Dibagi angka tiga posisi setelahnya", "Divided by the number three places on"), h("21 ÷ 89 = 0,236", "21 ÷ 89 = 0.236")],
        [h("78,6%", "78.6%"), h("Akar dari 0,618", "Square root of 0.618"), h("0,786", "0.786")],
        [h("127,2%", "127.2%"), h("Akar dari 1,618", "Square root of 1.618"), h("1,272", "1.272")],
        [h("161,8%", "161.8%"), h("Dibagi angka sebelumnya", "Divided by the number before"), h("89 ÷ 55 = 1,618", "89 ÷ 55 = 1.618")],
        [h("50%", "50%"), h("Bukan rasio Fibonacci [5]", "Not a Fibonacci ratio [5]"), h("—", "—")],
      ],
      note: tx(
        "Deret Fibonacci adalah 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, dan seterusnya. Setiap angka adalah jumlah dua angka sebelumnya. Jika satu angka dibagi angka di sekitarnya, hasilnya mendekati nilai yang tetap.",
        "The Fibonacci sequence is 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89 and so on. Each number is the sum of the two before it. Dividing a number by its neighbours gives near-fixed values.",
      ),
    },
    {
      kind: "steps",
      title: tx("Cara menarik Fibonacci", "How to draw Fibonacci"),
      items: [
        tx("Tentukan tren di timeframe besar, misalnya H4 atau D1.", "Set the trend on a big timeframe, H4 or D1 say."),
        tx("Pilih satu pergerakan yang jelas. Tren naik: A di lembah, B di puncak. Tren turun: A di puncak, B di lembah.", "Pick one clear move. Uptrend: A at the trough, B at the peak. Downtrend: A at the peak, B at the trough."),
        tx("Tarik dari A ke B. Level 0% ada di B dan 100% ada di A.", "Draw from A to B. The 0% level is at B and 100% at A."),
        tx("Tunggu koreksi ke area yang kamu incar, lalu tunggu reaksi harga.", "Wait for a correction to your area, then wait for price to react."),
      ],
    },
    {
      kind: "calc",
      title: tx("Rumus", "The formula"),
      lines: [
        tx("Retracement: tren naik B − (level × panjang AB); tren turun B + (level × panjang AB)", "Retracement: uptrend B − (level × AB); downtrend B + (level × AB)"),
        tx("Extension: tren naik A + (level × panjang AB); tren turun A − (level × panjang AB)", "Extension: uptrend A + (level × AB); downtrend A − (level × AB)"),
        tx("EURJPY: A 162,61, B 164,91, AB 2,30 (230 pip). Level 61,8% = 164,91 − (0,618 × 2,30) = 163,49", "EURJPY: A 162.61, B 164.91, AB 2.30 (230 pips). 61.8% level = 164.91 − (0.618 × 2.30) = 163.49"),
      ],
      note: tx("Pakai ujung ekor atau badan candle, tetapi harus konsisten.", "Use wick ends or candle bodies, but be consistent."),
    },
    {
      kind: "callout",
      tone: "warning",
      title: tx("Titik berbeda, level berbeda", "Different points, different levels"),
      text: tx(
        "Pada pergerakan GBPUSD dengan puncak B yang sama pada 31 Maret 2023, satu pilihan titik A menaruh level 61,8% di 1,2279 dan harga memantul di sana; pilihan A lain menaruhnya di 1,2343 dan harga menembusnya begitu saja. Setelah kejadian, kita mudah memilih titik yang terlihat cocok. Saat trading sungguhan, kamu tidak tahu mana yang akan dipakai pasar. Karena itu: pilih A dan B sebelum harga berkoreksi lalu jangan digeser; pilih pergerakan yang langsung terlihat jelas; dan ingat, satu swing punya banyak garis, jadi harga hampir selalu dekat dengan salah satunya [5]. Itu bukan bukti bahwa levelnya bekerja.",
        "On a GBPUSD move with the same peak B on 31 March 2023, one choice of A put the 61.8% level at 1.2279 and price bounced there; another put it at 1.2343 and price went straight through. After the fact it's easy to pick the points that look right. Trading for real, you don't know which the market will use. So: choose A and B before price corrects and don't move them; pick a move that's obvious at once; and remember a swing has many lines, so price is nearly always close to one of them [5]. That's no proof the level works.",
      ),
    },
    READ_FIB(false),
    { kind: "accordion", items: retracements },
    {
      kind: "table",
      head: [tx("", ""), tx("Level Fibonacci", "Fibonacci level"), tx("Level biasa", "Ordinary level")],
      rows: [
        [h("Memantul", "Bounced"), h("49,1%", "49.1%"), h("49,2%", "49.2%")],
        [h("Jumlah sentuhan", "Touches"), h("27.528", "27,528"), h("183.167", "183,167")],
      ],
      note: tx(
        "Apakah level Fibonacci lebih kuat? Uji ini membandingkan semua kedalaman koreksi dari 20% sampai 80%, bukan hanya level Fibonacci (H1 dan H4). \"Memantul\" berarti harga berbalik searah tren sejauh 15% panjang AB sebelum bergerak sejauh itu ke arah lawan. Tidak ada level yang menonjol, termasuk 61,8%. Satu artikel menyebut akurasi 61,8% mencapai 68% [3], tetapi tanpa data yang bisa diperiksa. Hasil uji ini tidak mendukung angka itu.",
        "Are Fibonacci levels stronger? This test compares every correction depth from 20% to 80%, not just Fibonacci levels (H1 and H4). \"Bounced\" means price turned back with the trend by 15% of AB before moving that far the other way. No level stands out, 61.8% included. One article claims 61.8% is 68% accurate [3], but with no data that can be checked. This test doesn't support that figure.",
      ),
    },
    {
      kind: "points",
      title: tx("Lalu, untuk apa mempelajarinya?", "So why learn it?"),
      items: [
        tx("Menghindari mengejar harga. Kamu menunggu koreksi, bukan membeli di puncak.", "Not chasing price. You wait for a correction instead of buying the top."),
        tx("Mengukur risiko. Jarak ke A dan B langsung terlihat, jadi rasionya bisa dihitung sebelum masuk.", "Measuring risk. The distances to A and B are plain to see, so the ratio can be worked out before entering."),
        tx("Menentukan target dengan cara yang sama setiap kali, sehingga hasilnya bisa dievaluasi.", "Setting targets the same way every time, so results can be reviewed."),
      ],
    },
    {
      kind: "table",
      head: [tx("Bagian", "Part"), tx("Harga", "Price"), tx("Jarak", "Distance")],
      rows: [
        [h("Entry buy di 61,8%", "Buy entry at 61.8%"), h("163,49", "163.49"), h("—", "—")],
        [h("Stop loss", "Stop loss"), h("162,51", "162.51"), h("98 pip", "98 pips")],
        [h("Target 1: titik B", "Target 1: point B"), h("164,91", "164.91"), h("142 pip", "142 pips")],
        [h("Rasio risiko : hasil", "Risk : reward"), h("", ""), h("1 : 1,45", "1 : 1.45")],
      ],
      note: tx(
        "Contoh rencana dari chart nyata: EURJPY H4, April 2024. Tren naik, A di 162,61 dan B di 164,91, stop loss 10 pip di bawah A. Trade ini berhasil. Dengan rasio 1 : 1,45, kamu perlu menang sekitar 41% untuk impas, sebelum spread. Di uji tadi, sentuhan 61,8% kembali ke B sekitar 37,5%. Jadi menyentuh level saja belum cukup: kamu butuh alasan lain, dan alasan itu perlu diuji di jurnalmu.",
        "A plan from a real chart: EURJPY H4, April 2024. An uptrend, A at 162.61 and B at 164.91, the stop 10 pips below A. This trade worked. At 1 : 1.45 you'd need to win about 41% to break even, before spread. In the test, 61.8% touches got back to B about 37.5% of the time. So touching the level isn't enough: you need another reason, and that reason needs testing in your journal.",
      ),
    },
    {
      kind: "points",
      title: tx("Supaya levelnya lebih berarti", "Making a level mean more"),
      items: [
        tx("Pilih level yang bertepatan dengan support, resistance, atau angka bulat.", "Pick levels that coincide with support, resistance or a round number."),
        tx("Pakai hanya saat ada tren. Di pasar sideways, A dan B tidak jelas.", "Use it only in a trend. In a sideways market, A and B aren't clear."),
        tx("Tunggu candle ditutup dan menunjukkan penolakan, jangan memasang order hanya karena ada garis.", "Wait for a closed candle showing rejection; don't place an order just because there's a line."),
        tx("Ketiga saran ini umum dipakai trader, tetapi belum diuji di materi ini.", "These three tips are common among traders, but haven't been tested in this material."),
      ],
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx("Kamu menarik Fibonacci, tetapi harga menembus 61,8%. Kamu menggeser titik A supaya level baru pas di tempat harga memantul. Apa masalahnya?", "You draw Fibonacci, but price breaks 61.8%. You move point A so a new level fits where price bounced. What's the problem?"),
          options: [tx("Tidak ada masalah, levelnya jadi lebih akurat", "None, the level is more accurate now"), tx("Levelnya dipilih setelah kejadian; saat trading sungguhan kamu tidak tahu titik mana yang dipakai pasar", "The level was chosen after the fact; trading for real you don't know which points the market uses")],
          answer: 1,
          explain: tx("Satu swing punya banyak garis, jadi harga hampir selalu dekat dengan salah satunya. Tetapkan A dan B sebelum koreksi, lalu jangan digeser.", "A swing has many lines, so price is nearly always near one. Fix A and B before the correction and don't move them."),
        },
        {
          scenario: tx("Sentuhan level 23,6% kembali ke B 76,5% dari waktu. Apakah itu setup yang bagus?", "Touches of 23.6% got back to B 76.5% of the time. Is that a good setup?"),
          options: [tx("Ya, 76,5% sangat tinggi", "Yes, 76.5% is very high"), tx("Tidak otomatis: peluang acaknya 76,4%, dan rasio risiko 1 : 0,31", "Not by itself: the random chance is 76.4%, and the ratio 1 : 0.31")],
          answer: 1,
          explain: tx("Peluangnya tinggi hanya karena B sudah dekat. Hasilnya sama dengan peluang acak, dan untungnya jauh lebih kecil dari risikonya.", "The odds are high only because B is close. The result equals random chance, and the profit is far smaller than the risk."),
        },
      ],
    },
    FIB_MISTAKES,
    {
      kind: "points",
      title: tx("Checklist sebelum masuk", "Checklist before entering"),
      items: [
        tx("Trennya jelas di timeframe besar", "The trend is clear on a big timeframe"),
        tx("A dan B sudah ditetapkan sebelum koreksi", "A and B were set before the correction"),
        tx("Ada alasan lain selain garis Fibonacci", "There's a reason besides the Fibonacci line"),
        tx("Candle sudah ditutup dan menunjukkan reaksi", "A closed candle shows a reaction"),
        tx("Stop loss dan target sudah ditentukan", "The stop and target are set"),
        tx("Rasio risiko dan hasilnya masuk akal", "The risk-to-reward ratio makes sense"),
        tx("Saya siap jika level ini ditembus", "I'm ready if this level breaks"),
      ],
    },
    { kind: "related", slugs: ["fibonacci-extension"] },
    FIB_METHOD,
  ],
  sources: FIB_SOURCES,
  sourcesNote: FIB_NOTE,
}

export const fibExtension: Lesson = {
  slug: "fibonacci-extension",
  level: 4,
  minutes: 6,
  title: tx("Fibonacci extension: memperkirakan target", "Fibonacci extension: estimating targets"),
  summary: tx(
    "Level 127,2%, 161,8%, dan 261,8% dengan contoh nyata, dan beda extension dengan projection.",
    "The 127.2%, 161.8% and 261.8% levels with real examples, and how extension differs from projection.",
  ),
  material: [FIB_MATERIAL],
  blocks: [
    {
      kind: "p",
      text: tx(
        "Extension dipakai setelah koreksi selesai dan harga bergerak lagi searah tren. Titik C adalah akhir koreksi. Level 100% adalah titik B, dan level di atasnya adalah calon target.",
        "Extensions are used once a correction has finished and price moves with the trend again. Point C is the end of the correction. The 100% level is point B, and the levels beyond it are possible targets.",
      ),
    },
    {
      kind: "calc",
      title: tx("Contoh EURUSD, Januari 2026: A 1,1578, B 1,1769, panjang AB 191 pip", "EURUSD, January 2026: A 1.1578, B 1.1769, AB 191 pips"),
      lines: [
        tx("127,2%: 1,1578 + (1,272 × 0,0191) = 1,1821", "127.2%: 1.1578 + (1.272 × 0.0191) = 1.1821"),
        tx("161,8%: 1,1578 + (1,618 × 0,0191) = 1,1887", "161.8%: 1.1578 + (1.618 × 0.0191) = 1.1887"),
        tx("261,8%: 1,1578 + (2,618 × 0,0191) = 1,2078", "261.8%: 1.1578 + (2.618 × 0.0191) = 1.2078"),
      ],
    },
    {
      kind: "table",
      head: [tx("Alat", "Tool"), tx("Titik yang dipakai", "Points used"), tx("Cara hitung (tren naik)", "Formula (uptrend)")],
      rows: [
        [h("Extension", "Extension"), h("A dan B", "A and B"), h("A + (level × panjang AB)", "A + (level × AB)")],
        [h("Projection atau expansion", "Projection or expansion"), h("A, B, dan C", "A, B and C"), h("C + (level × panjang AB)", "C + (level × AB)")],
      ],
      note: tx(
        "Keduanya sering disebut dengan nama yang sama [7], padahal hasilnya berbeda. Beberapa artikel mengajarkan cara tiga titik dengan nama extension [6]. Sebelum memakai angkanya, cek alat di platform-mu: jika meminta tiga klik, hasilnya dihitung dari C. Materi ini memakai cara dua titik.",
        "Both often go by the same name [7], yet give different results. Some articles teach the three-point method under the name extension [6]. Before using the numbers, check your platform's tool: if it asks for three clicks, it works from C. This material uses the two-point method.",
      ),
    },
    { kind: "related", slugs: ["fibonacci-retracement"] },
    READ_FIB(true),
    { kind: "accordion", items: extensions },
    {
      kind: "case",
      items: [
        {
          scenario: tx("Harga baru melewati B setelah koreksi 50%. Kamu memasang satu target saja di 261,8%. Apa risikonya?", "Price has just passed B after a 50% correction. You set a single target at 261.8%. What's the risk?"),
          options: [tx("Tidak ada, target jauh berarti untung besar", "None, a far target means a big profit"), tx("Hanya sekitar 1 dari 5 swing yang sampai ke 261,8%", "Only about 1 swing in 5 reaches 261.8%")],
          answer: 1,
          explain: tx("Dalam uji H4, 261,8% tercapai 22% dari 1.629 swing. Sebagian trader menutup separuh posisi di 127,2% lalu membiarkan sisanya.", "In the H4 test, 261.8% was reached on 22% of 1,629 swings. Some traders close half at 127.2% and let the rest run."),
        },
        {
          scenario: tx("Alat extension di platform-mu meminta tiga klik: A, B, dan C. Angkanya berbeda dari hitunganmu dengan rumus dua titik. Mengapa?", "Your platform's extension tool asks for three clicks: A, B and C. Its numbers differ from your two-point formula. Why?"),
          options: [tx("Platform-nya salah", "The platform is wrong"), tx("Alat tiga titik adalah projection, yang dihitung dari C", "A three-point tool is a projection, worked from C")],
          answer: 1,
          explain: tx("Extension memakai A dan B; projection atau expansion memakai A, B, dan C, sehingga hasilnya dihitung dari C.", "Extension uses A and B; projection or expansion uses A, B and C, so it works from C."),
        },
      ],
    },
    FIB_MISTAKES,
    {
      kind: "steps",
      title: tx("Latihan dengan Akun Demo TRY-REX", "Practice in the TRY-REX Demo Account"),
      items: [
        tx("Pilih satu pair dan satu level, misalnya 50%.", "Pick one pair and one level, 50% say."),
        tx("Tandai A dan B sebelum koreksi, lalu simpan screenshot.", "Mark A and B before the correction, then save a screenshot."),
        tx("Catat hasil minimal 30 sentuhan dalam R, termasuk yang gagal.", "Log at least 30 touches in R, failures included."),
        tx("Bandingkan dengan peluang acak di halaman level itu. Jika hasilnya sama saja, levelnya tidak menambah apa pun.", "Compare with the random chance on that level's page. If it's the same, the level adds nothing."),
      ],
    },
    FIB_METHOD,
  ],
  sources: FIB_SOURCES,
  sourcesNote: FIB_NOTE,
}

// ─── Supply and demand ───────────────────────────────────────────────────

const SD_ROWS = (type: Text, entry: Text, stop: Text, test: Text): [Text, Text][] => [
  [tx("Jenis", "Type"), type],
  [tx("Masuk", "Entry"), entry],
  [tx("Stop loss", "Stop loss"), stop],
  [tx("Target", "Target"), h("2 kali jarak stop loss, atau zona berlawanan terdekat", "Twice the stop distance, or the nearest opposite zone")],
  [tx("Hasil uji H4", "H4 test result"), test],
]
const zones = [
  item("sd-dbr", tx("Pola 1: Drop-Base-Rally (demand)", "Pattern 1: Drop-Base-Rally (demand)"), tx("Harga turun, berhenti sebentar, lalu naik tajam. Base-nya menjadi zona demand.", "Price falls, pauses, then rises sharply. The base becomes a demand zone."), SD_ROWS(h("Pembalikan dari turun ke naik", "A reversal from down to up"), h("Beli di batas dekat (atas) zona", "Buy at the zone's near (top) edge"), h("Di bawah batas jauh zona", "Below the zone's far edge"), h("Target tercapai 33,3% dari 633 zona. Batas impas: 33,3%", "Target reached on 33.3% of 633 zones. Break-even: 33.3%")), tx("Harga bisa masuk ke zona dengan candle turun yang besar. Zona tidak selalu mampu menahannya.", "Price can enter the zone on a big down candle. A zone can't always hold it.")),
  item("sd-rbr", tx("Pola 2: Rally-Base-Rally (demand)", "Pattern 2: Rally-Base-Rally (demand)"), tx("Harga naik, berhenti sebentar, lalu naik lagi. Base-nya menjadi zona demand.", "Price rises, pauses, then rises again. The base becomes a demand zone."), SD_ROWS(h("Penerus tren naik", "An uptrend continuation"), h("Beli di batas dekat (atas) zona", "Buy at the zone's near (top) edge"), h("Di bawah batas jauh zona", "Below the zone's far edge"), h("Target tercapai 35,7% ± 3,4 dari 754 zona. Batas impas: 33,3%", "Target reached on 35.7% ± 3.4 of 754 zones. Break-even: 33.3%")), tx("Persentasenya paling tinggi di antara empat pola, tetapi batas impas masih ada di dalam rentang ketidakpastiannya.", "It's the highest of the four, but break-even is still inside its uncertainty range.")),
  item("sd-rbd", tx("Pola 3: Rally-Base-Drop (supply)", "Pattern 3: Rally-Base-Drop (supply)"), tx("Harga naik, berhenti sebentar, lalu turun tajam. Base-nya menjadi zona supply.", "Price rises, pauses, then falls sharply. The base becomes a supply zone."), SD_ROWS(h("Pembalikan dari naik ke turun", "A reversal from up to down"), h("Jual di batas dekat (bawah) zona", "Sell at the zone's near (bottom) edge"), h("Di atas batas jauh zona", "Above the zone's far edge"), h("Target tercapai 31,9% dari 674 zona. Batas impas: 33,3%", "Target reached on 31.9% of 674 zones. Break-even: 33.3%")), tx("Base bisa hanya satu candle. Makin sedikit candle-nya, makin mudah kita salah menandai.", "A base can be just one candle. The fewer candles, the easier it is to mark it wrongly.")),
  item("sd-dbd", tx("Pola 4: Drop-Base-Drop (supply)", "Pattern 4: Drop-Base-Drop (supply)"), tx("Harga turun, berhenti sebentar, lalu turun lagi. Base-nya menjadi zona supply.", "Price falls, pauses, then falls again. The base becomes a supply zone."), SD_ROWS(h("Penerus tren turun", "A downtrend continuation"), h("Jual di batas dekat (bawah) zona", "Sell at the zone's near (bottom) edge"), h("Di atas batas jauh zona", "Above the zone's far edge"), h("Target tercapai 31,5% dari 752 zona. Batas impas: 33,3%", "Target reached on 31.5% of 752 zones. Break-even: 33.3%")), tx("Lebar zona menentukan ukuran lot. Zona lebar berarti stop loss jauh dan lot kecil.", "The zone's width sets the lot size. A wide zone means a distant stop and a small lot.")),
  item("sd-flip-ds", tx("Pola 5: Demand gagal menjadi supply", "Pattern 5: A failed demand becomes supply"), tx("Zona demand ditembus ke bawah. Saat harga naik kembali, zona itu dipakai sebagai supply.", "A demand zone breaks downward. When price comes back up, the zone is used as supply."), SD_ROWS(h("Zona berbalik fungsi (flip)", "A zone that flips"), h("Jual di batas bawah zona lama", "Sell at the old zone's bottom edge"), h("Di atas batas atas zona lama", "Above the old zone's top edge"), h("Target tercapai 33,4% dari 2.569 zona gagal (kedua arah digabung). Batas impas: 33,3%", "Target reached on 33.4% of 2,569 failed zones (both ways combined). Break-even: 33.3%")), tx("Tunggu candle ditutup di luar zona dulu. Sumbu yang lewat sebentar belum berarti zonanya gagal.", "Wait for a candle to close outside the zone first. A wick poking through doesn't mean the zone failed.")),
  item("sd-flip-sd", tx("Pola 6: Supply gagal menjadi demand", "Pattern 6: A failed supply becomes demand"), tx("Zona supply ditembus ke atas. Saat harga turun kembali, zona itu dipakai sebagai demand.", "A supply zone breaks upward. When price comes back down, the zone is used as demand."), SD_ROWS(h("Zona berbalik fungsi (flip)", "A zone that flips"), h("Beli di batas atas zona lama", "Buy at the old zone's top edge"), h("Di bawah batas bawah zona lama", "Below the old zone's bottom edge"), h("Target tercapai 33,4% dari 2.569 zona gagal (kedua arah digabung). Batas impas: 33,3%", "Target reached on 33.4% of 2,569 failed zones (both ways combined). Break-even: 33.3%")), tx("Tembusan bisa jauh dulu sebelum harga kembali. Jangan mengejar harga yang sudah lewat.", "The break can run far before price comes back. Don't chase price that has gone.")),
]

export const supplyDemand: Lesson = {
  slug: "supply-demand",
  level: 4,
  minutes: 9,
  title: tx("Zona supply dan demand", "Supply and demand zones"),
  summary: tx(
    "Empat pola dasar dan dua zona yang berbalik fungsi, cara menandai zona, contoh nyata, dan seberapa kuat zonanya dalam uji.",
    "Four basic patterns and two flipping zones, how to mark a zone, real examples, and how strong zones proved in testing.",
  ),
  material: ["Materi Supply dan Demand per Pola"],
  blocks: [
    {
      kind: "p",
      text: tx(
        "Zona supply dan demand adalah area tempat harga berhenti sebentar, lalu bergerak cepat menjauh. Idenya: jika harga kembali ke area itu, mungkin terjadi reaksi lagi.",
        "Supply and demand zones are areas where price paused briefly, then moved away fast. The idea: if price comes back to the area, it may react again.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Demand adalah area yang ditinggalkan harga dengan naik tajam. Supply adalah area yang ditinggalkan harga dengan turun tajam.", "Demand is an area price left by rising sharply. Supply is one it left by falling sharply."),
        tx("Zona digambar sebagai kotak, bukan garis.", "A zone is drawn as a box, not a line."),
        tx("Ada empat pola dasar, dinamai dari tiga gerakan: masuk, base, keluar.", "There are four basic patterns, named after three moves: in, base, out."),
        tx("Dalam uji di 9 pair, masuk di zona H4 mencapai target 1 : 2 sebanyak 33,1%. Batas impasnya 33,3%, dan zona sembarang menghasilkan angka yang mirip.", "In a test on 9 pairs, entering at H4 zones reached a 1 : 2 target 33.1% of the time. Break-even is 33.3%, and random zones gave similar figures."),
        tx("Kelebihan utamanya adalah batas salah yang jelas, bukan tingkat berhasil yang tinggi.", "Its main strength is a clear point where you're wrong, not a high success rate."),
      ],
    },
    {
      kind: "table",
      head: [tx("Pola", "Pattern"), tx("Zona", "Zone"), tx("Jenis", "Type"), tx("Singkatan", "Short")],
      rows: [
        [h("Drop-Base-Rally", "Drop-Base-Rally"), h("Demand", "Demand"), h("Pembalikan", "Reversal"), h("DBR", "DBR")],
        [h("Rally-Base-Rally", "Rally-Base-Rally"), h("Demand", "Demand"), h("Penerus tren", "Continuation"), h("RBR", "RBR")],
        [h("Rally-Base-Drop", "Rally-Base-Drop"), h("Supply", "Supply"), h("Pembalikan", "Reversal"), h("RBD", "RBD")],
        [h("Drop-Base-Drop", "Drop-Base-Drop"), h("Supply", "Supply"), h("Penerus tren", "Continuation"), h("DBD", "DBD")],
      ],
      note: tx("Drop berarti turun, rally berarti naik, dan base adalah jeda singkat di antaranya.", "Drop means falling, rally means rising, and the base is the short pause between."),
    },
    {
      kind: "table",
      head: [tx("", ""), tx("Supply dan demand", "Supply and demand"), tx("Support dan resistance", "Support and resistance")],
      rows: [
        [h("Bentuk", "Shape"), h("Kotak atau area", "A box or area"), h("Biasanya garis", "Usually a line")],
        [h("Dinilai dari", "Judged by"), h("Seberapa kuat harga menjauh", "How strongly price left"), h("Berapa kali harga memantul", "How often price bounced")],
        [h("Yang disukai", "Preferred"), h("Belum pernah disentuh lagi", "Not touched again yet"), h("Sudah sering diuji", "Tested many times")],
      ],
      note: tx("Perbedaan ini adalah kebiasaan para penggunanya [1]. Di chart, keduanya sering berada di tempat yang sama.", "These differences are the users' habits [1]. On a chart, the two are often in the same place."),
    },
    { kind: "related", slugs: ["support-resistance"] },
    {
      kind: "steps",
      title: tx("Cara menandai zona", "How to mark a zone"),
      items: [
        tx("Cari gerakan keluar yang kuat: candle besar yang jelas menjauh dari area sebelumnya.", "Find a strong move out: big candles clearly leaving the earlier area."),
        tx("Mundur ke base. Biasanya 1 sampai 6 candle kecil. Jika lebih panjang, itu lebih tepat disebut sideways [2].", "Step back to the base. Usually 1 to 6 small candles. If longer, it's better called sideways [2]."),
        tx("Gambar kotaknya. Demand: batas dekat di badan candle tertinggi di base, batas jauh di sumbu terendah. Supply: batas dekat di badan candle terendah di base, batas jauh di sumbu tertinggi. Sumbu candle keluar yang pertama juga ikut dihitung untuk batas jauh.", "Draw the box. Demand: near edge at the highest body in the base, far edge at the lowest wick. Supply: near edge at the lowest body in the base, far edge at the highest wick. The first candle out's wick counts for the far edge too."),
        tx("Perpanjang ke kanan sampai harga kembali atau zonanya ditembus.", "Extend it right until price returns or the zone breaks."),
      ],
    },
    {
      kind: "p",
      text: tx(
        "Sebagian sumber memakai seluruh sumbu untuk kedua batas, sehingga kotaknya lebih lebar. Pilih satu cara dan pakai terus.",
        "Some sources use the full wicks for both edges, so the box is wider. Pick one way and stick with it.",
      ),
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Cara membaca halaman pola", "How to read a pattern page"),
      text: tx(
        "Setiap pola punya dua contoh nyata H4. Kotak hijau adalah demand, kotak merah adalah supply, dan kolom amber menandai saat harga kembali ke zona. Semua contoh memakai aturan yang sama: masuk dengan limit order di batas dekat zona saat harga kembali pertama kali; stop loss sedikit di luar batas jauh zona; target 2 kali jarak stop loss (1 : 2). Berhasil berarti target tercapai sebelum stop loss. Dengan rasio ini, kamu perlu berhasil 33,3% untuk impas, sebelum biaya.",
        "Each pattern has two real H4 examples. Green boxes are demand, red boxes supply, and the amber column marks when price came back to the zone. All examples use the same rules: a limit order at the zone's near edge on the first return; the stop just beyond the far edge; the target twice the stop distance (1 : 2). Worked means the target came before the stop. At this ratio you need 33.3% to break even, before costs.",
      ),
    },
    {
      kind: "table",
      head: [tx("", ""), tx("Limit di zona", "Limit at the zone"), tx("Tunggu konfirmasi", "Wait for confirmation")],
      rows: [
        [h("Cara", "How"), h("Order dipasang sebelum harga datang", "The order is placed before price arrives"), h("Tunggu candle ditutup kembali searah", "Wait for a candle to close back your way")],
        [h("Kelebihan", "Upside"), h("Stop loss lebih dekat", "A closer stop"), h("Tidak langsung melawan gerakan yang kuat", "Not standing straight in front of a strong move")],
        [h("Kekurangan", "Downside"), h("Langsung kena jika zona ditembus", "Hit at once if the zone breaks"), h("Harga masuk lebih jauh, sebagian peluang terlewat", "A worse entry, some chances missed")],
        [h("Hasil uji H4, target 1 : 2", "H4 test, 1 : 2 target"), h("33,1% ± 1,7", "33.1% ± 1.7"), h("31,9% ± 2,2", "31.9% ± 2.2")],
      ],
      note: tx(
        "Konfirmasi satu candle tidak menaikkan hasilnya dalam uji ini. Konfirmasi tetap bisa membantumu lebih sabar, tetapi jangan menganggapnya pasti lebih akurat.",
        "One-candle confirmation didn't improve the result in this test. It can still help you be patient, but don't assume it's more accurate.",
      ),
    },
    { kind: "accordion", items: zones },
    {
      kind: "table",
      head: [tx("Yang diuji", "Tested"), tx("H4", "H4"), tx("D1", "D1")],
      rows: [
        [h("Semua zona", "All zones"), h("33,1% ± 1,7", "33.1% ± 1.7"), h("36,8% ± 4,7", "36.8% ± 4.7")],
        [h("Zona pembanding, digeser 1 rentang candle", "Comparison zones, shifted 1 candle range"), h("33,6% ± 1,7", "33.6% ± 1.7"), h("34,0% ± 4,5", "34.0% ± 4.5")],
        [h("Zona pembanding, digeser setengahnya", "Comparison zones, shifted half that"), h("32,4% ± 1,7", "32.4% ± 1.7"), h("37,3% ± 4,7", "37.3% ± 4.7")],
        [h("Zona gagal yang berbalik fungsi", "Failed zones that flipped"), h("33,4% ± 1,8", "33.4% ± 1.8"), h("31,8% ± 4,8", "31.8% ± 4.8")],
      ],
      note: tx(
        "Seberapa kuat zonanya? Zona dari 9 pair diuji dengan target 1 : 2. Zona pembanding punya ukuran dan waktu yang sama, tetapi digeser ke tempat yang tidak punya base. Tanda ± adalah rentang ketidakpastian 95%; belum termasuk spread. Zona asli dan zona pembanding hampir sama: uji ini tidak menemukan bukti bahwa base membuat harga lebih sering berbalik. Zona D1 terlihat lebih baik, tetapi zona pembandingnya juga, dan jumlahnya hanya 397.",
        "How strong are the zones? Zones from 9 pairs were tested with a 1 : 2 target. Comparison zones have the same size and timing, shifted to places with no base. ± is the 95% uncertainty range; spread not included. Real and comparison zones are almost the same: the test found no evidence that a base makes price turn more often. D1 zones look better, but so do their comparisons, and there are only 397.",
      ),
    },
    {
      kind: "table",
      head: [tx("Nasihat", "Advice"), tx("Hasil uji H4", "H4 test"), tx("Kesimpulan", "Verdict")],
      rows: [
        [h("Pakai zona yang belum disentuh", "Use untouched zones"), h("Sentuhan pertama 33,1%, kedua 32,0%", "First touch 33.1%, second 32.0%"), h("Bedanya kecil", "A small difference")],
        [h("Ikuti tren besar", "Follow the big trend"), h("Searah 34,4%, melawan 31,5%", "With it 34.4%, against 31.5%"), h("Arahnya sesuai, belum pasti", "The right way, not certain")],
        [h("Zona baru lebih kuat dari zona lama", "New zones beat old ones"), h("Baru 33,9%, lama 31,0%", "New 33.9%, old 31.0%"), h("Arahnya sesuai, belum pasti", "The right way, not certain")],
      ],
      note: tx(
        "\"Sentuhan kedua\" hanya menghitung zona yang bertahan di sentuhan pertama. \"Baru\" berarti harga kembali dalam 20 candle, dan \"lama\" berarti lebih dari 100 candle.",
        "\"Second touch\" only counts zones that held on the first. \"New\" means price came back within 20 candles; \"old\" means after more than 100.",
      ),
    },
    {
      kind: "points",
      title: tx("Jebakan yang perlu diketahui", "Traps to know"),
      items: [
        tx("Terlihat sempurna di masa lalu. Di chart lama, kita mudah menemukan base yang berhasil dan melewatkan yang gagal [3].", "Perfect in hindsight. On old charts it's easy to find the bases that worked and miss the ones that failed [3]."),
        tx("Hampir semua zona akhirnya ditembus. Di H4, 83% zona ditembus dalam 600 candle, atau sekitar 100 hari perdagangan.", "Almost every zone breaks in the end. On H4, 83% broke within 600 candles, about 100 trading days."),
        tx("Terlalu banyak zona. Dengan aturan di materi ini saja, setiap pair punya sekitar 22 zona H4 per tahun.", "Too many zones. With this material's rules alone, each pair has about 22 H4 zones a year."),
        tx("\"Jejak bank besar\" adalah dugaan. Tidak ada yang bisa melihat sisa order di zona itu dari chart [1][2].", "\"Big-bank footprints\" are a guess. Nobody can see leftover orders in a zone from a chart [1][2]."),
        tx("Berita besar bisa menembus zona mana pun, dan stop loss bisa terisi di harga yang lebih buruk.", "Big news can break any zone, and a stop can fill at a worse price."),
      ],
    },
    {
      kind: "points",
      title: tx("Lalu, untuk apa zona ini?", "So what are zones for?"),
      items: [
        tx("Menentukan batas salah. Jika harga ditutup di luar batas jauh, idemu sudah tidak berlaku.", "Setting where you're wrong. If price closes beyond the far edge, your idea no longer holds."),
        tx("Merencanakan sebelum harga datang. Harga masuk, stop loss, dan lot bisa dihitung dengan tenang.", "Planning before price arrives. Entry, stop and lot can be worked out calmly."),
        tx("Menentukan target. Zona berlawanan terdekat bisa menjadi tempat mengambil untung.", "Setting targets. The nearest opposite zone can be where you take profit."),
      ],
    },
    {
      kind: "steps",
      title: tx("Cara memakainya", "How to use them"),
      items: [
        tx("Tentukan arah tren di D1 atau H4.", "Set the trend on D1 or H4."),
        tx("Tandai dua atau tiga zona paling jelas saja.", "Mark only the two or three clearest zones."),
        tx("Cek jarak ke zona berlawanan. Jika kurang dari 2 kali risiko, lewati.", "Check the distance to the opposite zone. If it's less than twice the risk, skip it."),
        tx("Hitung lot dari lebar zona ditambah jarak aman.", "Size the lot from the zone's width plus a safety margin."),
        tx("Cek jadwal berita, lalu tunggu harga datang.", "Check the news calendar, then wait for price to come."),
      ],
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx("Kamu menemukan base yang sempurna di chart tahun lalu, dan semua zona yang kamu tandai di sana berhasil. Apa yang perlu diwaspadai?", "You find perfect bases on last year's chart, and every zone you marked there worked. What should you watch for?"),
          options: [tx("Tidak ada, berarti caranya terbukti", "Nothing, the method is proven"), tx("Hindsight: di chart lama kita mudah menemukan yang berhasil dan melewatkan yang gagal", "Hindsight: on old charts we easily find the winners and miss the losers")],
          answer: 1,
          explain: tx("Tandai semua zona yang memenuhi aturanmu, bukan hanya yang bagus, lalu catat hasilnya. Dalam uji, zona asli dan zona pembanding hasilnya hampir sama.", "Mark every zone that meets your rules, not just the good ones, then log the results. In testing, real and comparison zones did almost the same."),
        },
        {
          scenario: tx("Harga mendekati zona demand, tetapi zona supply terdekat hanya 1,5 kali jarak stop loss di atas harga masuk. Apa yang dilakukan?", "Price nears a demand zone, but the nearest supply zone is only 1.5 times the stop distance above the entry. What do you do?"),
          options: [tx("Tetap buy dengan target 1 : 2", "Buy anyway with a 1 : 2 target"), tx("Lewati: jarak ke zona berlawanan kurang dari 2 kali risiko", "Skip it: the opposite zone is less than twice the risk away")],
          answer: 1,
          explain: tx("Cek jarak ke zona berlawanan sebelum masuk. Jika kurang dari 2 kali risiko, lewati.", "Check the distance to the opposite zone before entering. If it's less than twice the risk, skip it."),
        },
        {
          scenario: tx("Zona demand-mu hampir ditembus. Kamu ingin memindahkan stop loss lebih jauh supaya tidak kena. Apa yang sebaiknya dilakukan?", "Your demand zone is about to break. You want to move the stop further so it isn't hit. What should you do?"),
          options: [tx("Pindahkan stop loss", "Move the stop"), tx("Terima rugi sesuai rencana", "Accept the planned loss")],
          answer: 1,
          explain: tx("Batas jauh zona adalah tempat idemu salah. Memindahkan stop loss saat zona hampir ditembus adalah salah satu kesalahan yang sering terjadi.", "The zone's far edge is where your idea is wrong. Moving the stop as the zone is about to break is one of the common mistakes."),
        },
      ],
    },
    {
      kind: "table",
      head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
      rows: [
        [h("Menandai semua jeda kecil sebagai zona", "Marking every small pause as a zone"), h("Pilih yang gerakan keluarnya paling kuat", "Pick the ones with the strongest move out")],
        [h("Memindahkan stop loss saat zona hampir ditembus", "Moving the stop as the zone is about to break"), h("Terima rugi sesuai rencana", "Accept the planned loss")],
        [h("Memakai lot yang sama di semua zona", "Using the same lot at every zone"), h("Sesuaikan dengan lebar zona", "Fit it to the zone's width")],
        [h("Menggambar ulang kotak setelah harga lewat", "Redrawing the box after price has passed"), h("Tetapkan batas sebelum harga kembali", "Fix the edges before price returns")],
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum masuk", "Checklist before entering"),
      items: [
        tx("Gerakan keluarnya kuat dan jelas", "The move out is strong and clear"),
        tx("Base-nya pendek", "The base is short"),
        tx("Arahnya sesuai dengan tren besar", "The direction fits the big trend"),
        tx("Zona berlawanan cukup jauh", "The opposite zone is far enough"),
        tx("Stop loss di luar batas jauh, dan lot sudah dihitung", "The stop is beyond the far edge, and the lot is worked out"),
        tx("Tidak ada berita besar yang dekat", "No big news is near"),
        tx("Saya siap jika zona ini ditembus", "I'm ready if this zone breaks"),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Data: harga historis 9 pair TRY-REX, 2011 sampai Desember 2026. Hari dimulai pukul 17.00 New York. Ada 3.224 zona H4 dan 461 zona D1. Base berisi 1 sampai 6 candle kecil dengan tinggi maksimal 1,3 kali rata-rata rentang 14 candle. Gerakan masuk dan keluar minimal 1,5 kali rata-rata itu. Zona baru dipakai setelah gerakan keluarnya selesai. Hasil transaksi dihitung dengan candle H1. Jika satu candle menyentuh stop loss dan target, dihitung gagal, kecuali jika candle masuknya ditutup melewati target tanpa menyentuh stop loss. Batasannya: aturan base yang berbeda akan menemukan zona yang berbeda. Contoh chart di halaman ini disimulasikan pada candle H4.",
        "Data: historical prices of TRY-REX's 9 pairs, 2011 to December 2026. Days start at 17:00 New York. There are 3,224 H4 zones and 461 D1 zones. A base is 1 to 6 small candles at most 1.3 times the 14-candle average range tall. Moves in and out are at least 1.5 times that average. A zone is only used once its move out has finished. Trade results are worked out on H1 candles. If one candle touched stop and target, it counts as a failure, unless the entry candle closed past the target without touching the stop. Limit: different base rules find different zones. The example charts on this page are simulated on H4 candles.",
      ),
    },
  ],
  sources: [
    { title: "What Is Supply and Demand in Trading", publisher: "CMC Markets", url: "https://www.cmcmarkets.com/en-gb/technical-analysis/what-is-supply-and-demand-in-trading" },
    { title: "Supply Demand Zone", publisher: "Bitsgap", url: "https://bitsgap.com/id/akademi/indikator-teknikal/supply-demand-zone" },
    { title: "Failed Zones and Traps", publisher: "AK Orderflow", url: "https://akorderflow.com/courses/supply-demand/failed-zones-traps/" },
    { title: "Drop Base Rally (acuan batas zona dan stop loss)", publisher: "Learning with Dzul", url: "https://learningwithdzul.com/financial-market/drop-base-rally/" },
  ],
  sourcesNote: tx(
    "Pembanding: Didimax (3 artikel), Trive Invest, MarketPro, Alchemy Markets, Forextity, dan Pepperstone. Artikel JavaFX tidak terbaca isinya, jadi tidak dipakai.",
    "Also compared: Didimax (3 articles), Trive Invest, MarketPro, Alchemy Markets, Forextity and Pepperstone. The JavaFX article couldn't be read, so it wasn't used.",
  ),
}
