import type { Block, Lesson, Text } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi EMA 20 dan 50 per Setup", "Materi RSI per Sinyal" and
// "Materi MACD per Sinyal" (Data Learn 101, Level 4), extending the existing
// Moving Average and RSI lessons and adding MACD. Test figures are the
// handouts', copied exactly; each setup's and signal's two real charts come
// from lib/learn/examples.json, found with the handout's rules. The MACD
// handout's "garis oranye" signal line is drawn in the theme's signal colour.

const h = (id: string, en: string) => tx(id, en)
const HEAD = [tx("Bagian", "Part"), tx("Penjelasan", "Detail")]
function item(prefix: string, key: string, title: Text, line: Text, rows: [Text, Text][], watch: Text) {
  const blocks: Block[] = [
    { kind: "sketch", name: `${prefix}-${key}` },
    { kind: "table", head: HEAD, rows },
    { kind: "example", ids: [`${prefix}-${key}-a`, `${prefix}-${key}-b`] },
    { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: watch },
  ]
  return { title, summary: line, blocks }
}
const R = {
  hint: tx("Petunjuk", "Points to"),
  conf: tx("Konfirmasi", "Confirmation"),
  sl: tx("Stop loss", "Stop loss"),
  slU: tx("Stop loss umum", "Usual stop loss"),
  tp: tx("Target", "Target"),
  test: tx("Hasil uji H4", "H4 test result"),
  feat: tx("Ciri", "Features"),
}
const TWO_R = h("2 kali jarak stop loss", "Twice the stop distance")

// ─── EMA 20 and 50 ───────────────────────────────────────────────────────

const emaItems = [
  item("ema", "cross-up", tx("Setup 1: Persilangan ke atas", "Setup 1: Upward cross"), tx("EMA 20 memotong EMA 50 dari bawah ke atas. Tren jangka pendek mulai lebih kuat daripada tren menengah.", "EMA 20 crosses above EMA 50. The short-term trend is getting stronger than the medium-term one."), [
    [R.hint, h("Tren mungkin berubah menjadi naik", "The trend may be turning up")],
    [R.conf, h("EMA 20 melewati EMA 50, dan candle-nya sudah ditutup", "EMA 20 passes EMA 50, and the candle has closed")],
    [R.sl, h("Di bawah titik terendah 5 candle terakhir", "Below the low of the last 5 candles")],
    [R.tp, TWO_R],
    [R.test, h("Target tercapai 34,1% dari 2.165 sinyal. Batas impas: 33,3%", "Target reached on 34.1% of 2,165 signals. Break-even: 33.3%")],
  ], tx("Sinyal ini terlambat. Saat muncul, harga biasanya sudah jauh dari lembahnya.", "This signal is late. By the time it appears, price is usually well off its low.")),
  item("ema", "cross-down", tx("Setup 2: Persilangan ke bawah", "Setup 2: Downward cross"), tx("EMA 20 memotong EMA 50 dari atas ke bawah. Tren jangka pendek mulai lebih lemah daripada tren menengah.", "EMA 20 crosses below EMA 50. The short-term trend is getting weaker than the medium-term one."), [
    [R.hint, h("Tren mungkin berubah menjadi turun", "The trend may be turning down")],
    [R.conf, h("EMA 20 turun melewati EMA 50, dan candle-nya sudah ditutup", "EMA 20 drops through EMA 50, and the candle has closed")],
    [R.sl, h("Di atas titik tertinggi 5 candle terakhir", "Above the high of the last 5 candles")],
    [R.tp, TWO_R],
    [R.test, h("Target tercapai 31,8% dari 2.161 sinyal. Batas impas: 33,3%", "Target reached on 31.8% of 2,161 signals. Break-even: 33.3%")],
  ], tx("Sinyal sering muncul saat harga sudah turun jauh, dan harga bisa kembali ke garis EMA lalu menyentuh stop loss.", "The signal often comes when price has already fallen a lot, and price can come back to the EMA and hit the stop.")),
  item("ema", "pb20-up", tx("Setup 3: Pullback ke EMA 20 saat tren naik", "Setup 3: Pullback to EMA 20 in an uptrend"), tx("Tren sedang naik, lalu harga turun sebentar menyentuh EMA 20 dan ditutup naik lagi.", "The trend is up; price dips to touch EMA 20 and closes back up."), [
    [R.hint, h("Tren naik berlanjut setelah koreksi pendek", "The uptrend carries on after a short pullback")],
    [R.conf, h("Kedua EMA naik, candle menyentuh EMA 20, lalu ditutup hijau di atasnya", "Both EMAs rising, a candle touches EMA 20 and closes green above it")],
    [R.sl, h("Di bawah titik terendah 5 candle terakhir", "Below the low of the last 5 candles")],
    [R.tp, TWO_R],
    [R.test, h("Target tercapai 32,7% dari 918 sinyal. Batas impas: 33,3%", "Target reached on 32.7% of 918 signals. Break-even: 33.3%")],
  ], tx("Jika harga sudah lama mendatar sebelum sinyal muncul, tren sedang melambat dan perlu diwaspadai.", "If price had been flat for a while before the signal, the trend is slowing; be wary.")),
  item("ema", "pb20-down", tx("Setup 4: Pullback ke EMA 20 saat tren turun", "Setup 4: Pullback to EMA 20 in a downtrend"), tx("Tren sedang turun, lalu harga naik sebentar menyentuh EMA 20 dan ditutup turun lagi.", "The trend is down; price rises to touch EMA 20 and closes back down."), [
    [R.hint, h("Tren turun berlanjut setelah koreksi pendek", "The downtrend carries on after a short pullback")],
    [R.conf, h("Kedua EMA turun, candle menyentuh EMA 20, lalu ditutup merah di bawahnya", "Both EMAs falling, a candle touches EMA 20 and closes red below it")],
    [R.sl, h("Di atas titik tertinggi 5 candle terakhir", "Above the high of the last 5 candles")],
    [R.tp, TWO_R],
    [R.test, h("Target tercapai 31,9% dari 764 sinyal. Batas impas: 33,3%", "Target reached on 31.9% of 764 signals. Break-even: 33.3%")],
  ], tx("Harga bisa hampir sampai target lalu berbalik. Putuskan sejak awal apakah kamu akan menutup sebagian di tengah jalan.", "Price can get almost to the target and turn. Decide at the start whether you'll close part of it on the way.")),
  item("ema", "pb50-up", tx("Setup 5: Pullback ke EMA 50 saat tren naik", "Setup 5: Pullback to EMA 50 in an uptrend"), tx("Koreksinya lebih dalam. Harga melewati EMA 20, menyentuh EMA 50, lalu ditutup naik lagi.", "A deeper pullback. Price goes through EMA 20, touches EMA 50, and closes back up."), [
    [R.hint, h("Tren naik masih bertahan setelah koreksi dalam", "The uptrend holds after a deep pullback")],
    [R.conf, h("Kedua EMA naik, candle menyentuh EMA 50, lalu ditutup hijau di atasnya", "Both EMAs rising, a candle touches EMA 50 and closes green above it")],
    [R.sl, h("Di bawah titik terendah 5 candle terakhir", "Below the low of the last 5 candles")],
    [R.tp, TWO_R],
    [R.test, h("Target tercapai 37,0% ± 6,2 dari 230 sinyal. Batas impas: 33,3%", "Target reached on 37.0% ± 6.2 of 230 signals. Break-even: 33.3%")],
  ], tx("Persentasenya terlihat lebih tinggi, tetapi contohnya sedikit, jadi rentangnya lebar. Di H1 hasilnya tidak terulang.", "The figure looks higher, but there are few examples, so the range is wide. On H1 the result wasn't repeated.")),
  item("ema", "pb50-down", tx("Setup 6: Pullback ke EMA 50 saat tren turun", "Setup 6: Pullback to EMA 50 in a downtrend"), tx("Koreksinya lebih dalam. Harga naik melewati EMA 20, menyentuh EMA 50, lalu ditutup turun lagi.", "A deeper pullback. Price rises through EMA 20, touches EMA 50, and closes back down."), [
    [R.hint, h("Tren turun masih bertahan setelah koreksi dalam", "The downtrend holds after a deep pullback")],
    [R.conf, h("Kedua EMA turun, candle menyentuh EMA 50, lalu ditutup merah di bawahnya", "Both EMAs falling, a candle touches EMA 50 and closes red below it")],
    [R.sl, h("Di atas titik tertinggi 5 candle terakhir", "Above the high of the last 5 candles")],
    [R.tp, TWO_R],
    [R.test, h("Target tercapai 34,5% ± 6,5 dari 206 sinyal. Batas impas: 33,3%", "Target reached on 34.5% ± 6.5 of 206 signals. Break-even: 33.3%")],
  ], tx("Jika harga ditutup di atas EMA 50, koreksinya sudah terlalu dalam dan setup ini batal [2].", "If price closes above EMA 50, the pullback has gone too deep and the setup is off [2].")),
]

export const emaSetups: Lesson = {
  slug: "ema-20-50-setup",
  level: 4,
  minutes: 9,
  title: tx("EMA 20 dan EMA 50 per setup", "EMA 20 and EMA 50, setup by setup"),
  summary: tx(
    "Persilangan dan pullback, dengan contoh nyata, hasil uji, dan masalah terbesarnya: pasar sideways.",
    "Crosses and pullbacks, with real examples, test results and their biggest problem: sideways markets.",
  ),
  material: ["Materi EMA 20 dan 50 per Setup"],
  blocks: [
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("EMA 20 mengikuti harga lebih cepat. EMA 50 lebih halus dan menunjukkan tren menengah.", "EMA 20 follows price faster. EMA 50 is smoother and shows the medium-term trend."),
        tx("Dua cara pakai yang umum: persilangan (tren berubah) dan pullback (ikut tren setelah koreksi).", "Two common uses: crosses (the trend changes) and pullbacks (joining the trend after a correction)."),
        tx("Dalam uji di 9 pair, hasilnya mendekati impas sebelum biaya. Angka 20 dan 50 juga tidak lebih baik daripada angka lain.", "In a test on 9 pairs, results were close to break-even before costs. 20 and 50 were no better than other numbers either."),
        tx("EMA dihitung dari harga yang sudah lewat, jadi selalu terlambat dan sering salah di pasar sideways.", "EMA is built from past prices, so it's always late and often wrong in sideways markets."),
        tx("EMA paling berguna untuk membaca tren dan menyaring trade, bukan sebagai sinyal tunggal.", "EMA is most useful for reading the trend and filtering trades, not as a lone signal."),
      ],
    },
    { kind: "related", slugs: ["moving-average"] },
    {
      kind: "calc",
      title: tx("Rumus", "The formula"),
      lines: [
        tx("EMA hari ini = (harga × pengali) + (EMA sebelumnya × (1 − pengali))", "EMA today = (price × multiplier) + (previous EMA × (1 − multiplier))"),
        tx("Pengali = 2 ÷ (periode + 1): EMA 20 → 0,0952; EMA 50 → 0,0392", "Multiplier = 2 ÷ (period + 1): EMA 20 → 0.0952; EMA 50 → 0.0392"),
        tx("GBPCAD H4, 28 Februari 2025: (1,81771 × 0,0952) + (1,81374 × 0,9048) = 1,81412", "GBPCAD H4, 28 February 2025: (1.81771 × 0.0952) + (1.81374 × 0.9048) = 1.81412"),
      ],
      note: tx("Harga terbaru berpengaruh sekitar 9,5% pada EMA 20, dan hanya 3,9% pada EMA 50.", "The latest price weighs about 9.5% in EMA 20, and only 3.9% in EMA 50."),
    },
    {
      kind: "table",
      head: [tx("Kondisi", "Condition"), tx("Ciri", "Features"), tx("Yang dilakukan", "What to do")],
      rows: [
        [h("Tren naik", "Uptrend"), h("EMA 20 di atas EMA 50, keduanya naik", "EMA 20 above EMA 50, both rising"), h("Cari peluang beli saja", "Look for buys only")],
        [h("Tren turun", "Downtrend"), h("EMA 20 di bawah EMA 50, keduanya turun", "EMA 20 below EMA 50, both falling"), h("Cari peluang jual saja", "Look for sells only")],
        [h("Sideways", "Sideways"), h("Kedua garis datar dan saling menempel", "Both lines flat and close together"), h("Jangan pakai EMA", "Don't use the EMAs")],
      ],
      note: tx(
        "Ada satu artikel yang menuliskan arahnya terbalik, yaitu EMA 50 di atas EMA 20 disebut bullish. Yang benar: EMA 20 di atas EMA 50 berarti bullish, karena harga terbaru lebih tinggi daripada rata-rata yang lebih lama. Garis EMA sebaiknya dianggap zona, bukan harga yang tepat [1]: harga sering menembus sedikit lalu kembali.",
        "One article had it the wrong way round, calling EMA 50 above EMA 20 bullish. The right way: EMA 20 above EMA 50 is bullish, because recent prices are higher than the older average. Treat an EMA as a zone, not an exact price [1]: price often pokes through a little and comes back.",
      ),
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Cara membaca halaman setup", "How to read a setup page"),
      text: tx(
        "Setiap setup punya dua contoh nyata H4. Kolom amber menandai candle sinyal, dan harga masuknya adalah penutupan candle itu. Semua contoh memakai aturan yang sama, mirip strategi pullback yang banyak diajarkan [2][3]: stop loss sedikit di luar titik terendah (untuk beli) atau tertinggi (untuk jual) dari 5 candle terakhir; target 2 kali jarak stop loss, jadi rasionya 1 : 2. Berhasil berarti target tercapai sebelum stop loss. Dengan rasio 1 : 2, kamu perlu berhasil 33,3% hanya untuk impas, sebelum biaya.",
        "Each setup has two real H4 examples. The amber column marks the signal candle, and the entry is its close. All examples use the same rules, like the widely taught pullback strategy [2][3]: the stop just beyond the low (buys) or high (sells) of the last 5 candles; the target twice the stop distance, a 1 : 2 ratio. Worked means the target came before the stop. At 1 : 2 you need to be right 33.3% of the time just to break even, before costs.",
      ),
    },
    { kind: "accordion", items: emaItems },
    {
      kind: "calc",
      title: tx("Contoh menghitung rencana", "Working out a plan"),
      lines: [
        tx("USDCAD H4, 21 Mei 2026, pullback ke EMA 50. Modal US$1.000, risiko 1% atau US$10", "USDCAD H4, 21 May 2026, pullback to EMA 50. Capital US$1,000, risk 1% or US$10"),
        tx("Entry buy 1,3749 · stop loss 1,3719 (30 pip) · target 1,3810 (60 pip)", "Buy entry 1.3749 · stop loss 1.3719 (30 pips) · target 1.3810 (60 pips)"),
        tx("Risiko per pip: US$10 ÷ 30 pip = US$0,33", "Risk per pip: US$10 ÷ 30 pips = US$0.33"),
        tx("Nilai 1 pip USDCAD untuk 0,01 lot sekitar US$0,07 → sekitar 0,04 lot (dibulatkan ke bawah)", "1 pip of USDCAD at 0.01 lot is about US$0.07 → about 0.04 lot (rounded down)"),
      ],
    },
    { kind: "heading", text: tx("Masalah terbesar: pasar sideways", "The biggest problem: sideways markets") },
    { kind: "example", ids: ["ema-sideways"] },
    {
      kind: "p",
      text: tx(
        "Saat harga mendatar, EMA 20 dan EMA 50 saling menempel dan bolak-balik berpotongan. Contoh ini sengaja dipilih karena buruk, tetapi bukan kejadian langka: di H4, 20% persilangan disusul persilangan ke arah sebaliknya dalam 10 candle atau kurang. Persilangan juga terlambat: saat EMA 20 dan 50 berpotongan, harga biasanya sudah bergerak sekitar 4,6 kali rata-rata rentang candle dari titik terjauhnya.",
        "When price goes flat, EMA 20 and EMA 50 stick together and cross back and forth. This example was picked because it's bad, but it isn't rare: on H4, 20% of crosses are followed by a cross the other way within 10 candles. Crosses are late too: by the time EMA 20 and 50 cross, price has usually moved about 4.6 times the average candle range from its extreme.",
      ),
    },
    {
      kind: "points",
      title: tx("Cara mengenalinya", "How to recognise it"),
      items: [
        tx("EMA 50 hampir datar.", "EMA 50 is almost flat."),
        tx("Jarak kedua EMA lebih kecil daripada panjang satu candle biasa.", "The gap between the EMAs is smaller than one ordinary candle."),
        tx("Harga berkali-kali menembus kedua garis dari dua arah.", "Price keeps crossing both lines from both sides."),
      ],
    },
    {
      kind: "table",
      head: [tx("Setup", "Setup"), tx("H1", "H1"), tx("H4", "H4"), tx("D1", "D1")],
      rows: [
        [h("Persilangan", "Cross"), h("33,5% ± 0,7", "33.5% ± 0.7"), h("33,0% ± 1,4", "33.0% ± 1.4"), h("33,6% ± 3,4", "33.6% ± 3.4")],
        [h("Pullback EMA 20", "EMA 20 pullback"), h("34,7% ± 1,1", "34.7% ± 1.1"), h("32,3% ± 2,2", "32.3% ± 2.2"), h("32,4% ± 5,8", "32.4% ± 5.8")],
        [h("Pullback EMA 50", "EMA 50 pullback"), h("33,4% ± 2,1", "33.4% ± 2.1"), h("35,8% ± 4,5", "35.8% ± 4.5"), h("38,2% ± 10,9", "38.2% ± 10.9")],
      ],
      note: tx(
        "Persentase target tercapai dengan rasio 1 : 2, gabungan beli dan jual. Batas impasnya 33,3%. Tanda ± adalah rentang ketidakpastian 95%. Belum termasuk spread. Pullback EMA 20 di H1 sedikit di atas impas, kira-kira +0,04R per trade, tetapi stop loss-nya biasanya hanya sekitar 19 pip, jadi biaya 1 pip saja sudah 0,05R: keuntungannya habis. Pullback EMA 50 di D1 terlihat paling tinggi, tetapi hanya dari 76 contoh selama 16 tahun.",
        "Share of targets reached at 1 : 2, buys and sells combined. Break-even is 33.3%. ± is the 95% uncertainty range. Spread not included. The H1 EMA 20 pullback is slightly above break-even, about +0.04R per trade, but its stop is usually only about 19 pips, so a single pip of cost is already 0.05R: the edge is gone. The D1 EMA 50 pullback looks highest, but from only 76 examples in 16 years.",
      ),
    },
    {
      kind: "table",
      head: [tx("Pasangan EMA", "EMA pair"), tx("Persilangan", "Cross"), tx("Pullback EMA cepat", "Fast pullback"), tx("Pullback EMA lambat", "Slow pullback")],
      rows: [
        [h("20 dan 50", "20 and 50"), h("49,1%", "49.1%"), h("50,3%", "50.3%"), h("53,9%", "53.9%")],
        [h("17 dan 43", "17 and 43"), h("49,7%", "49.7%"), h("50,6%", "50.6%"), h("51,7%", "51.7%")],
        [h("23 dan 57", "23 and 57"), h("49,7%", "49.7%"), h("50,3%", "50.3%"), h("53,2%", "53.2%")],
        [h("13 dan 34", "13 and 34"), h("50,1%", "50.1%"), h("50,3%", "50.3%"), h("51,9%", "51.9%")],
        [h("50 dan 200", "50 and 200"), h("48,6%", "48.6%"), h("49,0%", "49.0%"), h("47,6%", "47.6%")],
      ],
      note: tx(
        "Apakah angka 20 dan 50 istimewa? Pasangan periode lain diuji di H4 dengan target dan stop loss berjarak sama, sehingga hasil acaknya sekitar 50%. Hasilnya mirip. Angka 20 dan 50 populer karena kebiasaan, bukan karena terbukti paling baik [2]. Penelitian yang dikutip Capital24 juga menunjukkan bahwa keuntungan aturan moving average di pasar mata uang sudah hilang sejak awal 1990-an [1].",
        "Are 20 and 50 special? Other period pairs were tested on H4 with target and stop at equal distances, so a random result is about 50%. The results are alike. 20 and 50 are popular by habit, not because they're proven best [2]. Research cited by Capital24 also shows the edge of moving-average rules in currency markets has been gone since the early 1990s [1].",
      ),
    },
    {
      kind: "points",
      title: tx("Lalu, untuk apa EMA?", "So what is EMA for?"),
      items: [
        tx("Menentukan arah. Kamu langsung tahu apakah sebaiknya mencari beli, jual, atau menunggu.", "Setting direction. You see at once whether to look for buys, sells, or wait."),
        tx("Menghindari mengejar harga. Jika harga sudah jauh dari EMA 20, stop loss yang masuk akal juga ikut jauh.", "Not chasing price. If price is far from EMA 20, a sensible stop is far too."),
        tx("Membuat aturan yang konsisten. Aturannya jelas, jadi hasilnya bisa dicatat dan dinilai.", "Consistent rules. They're clear, so results can be logged and judged."),
      ],
    },
    {
      kind: "steps",
      title: tx("Cara memakainya", "How to use it"),
      items: [
        tx("Lihat kemiringan dan urutan kedua EMA. Jika datar, berhenti di sini.", "Check the EMAs' slope and order. If they're flat, stop here."),
        tx("Tandai support dan resistance dari harga.", "Mark support and resistance from price."),
        tx("Tunggu pullback ke area EMA yang bertepatan dengan level itu.", "Wait for a pullback to the EMA area that lines up with that level."),
        tx("Tunggu candle ditutup kembali searah tren.", "Wait for a candle to close back with the trend."),
        tx("Tentukan stop loss dari struktur harga, lalu hitung lot dan rasionya.", "Set the stop from price structure, then work out the lot and the ratio."),
      ],
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx("EMA 20 dan EMA 50 datar dan saling menempel, dan baru saja berpotongan ke atas. Apa yang sebaiknya dilakukan?", "EMA 20 and EMA 50 are flat and close together, and have just crossed up. What should you do?"),
          options: [tx("Buy, persilangan ke atas berarti tren naik", "Buy, an upward cross means an uptrend"), tx("Tunggu: ini ciri pasar sideways, saat persilangan sering bolak-balik", "Wait: this is a sideways market, where crosses often flip")],
          answer: 1,
          explain: tx("Saat kedua garis datar dan menempel, EMA sering salah. Di H4, 20% persilangan disusul persilangan berlawanan dalam 10 candle atau kurang.", "When both lines are flat and close, EMA is often wrong. On H4, 20% of crosses are followed by an opposite cross within 10 candles."),
        },
        {
          scenario: tx("Setup pullback EMA 20 dengan rasio 1 : 2 berhasil 34,7% di H1, dan stop loss-nya biasanya 19 pip. Spread 1 pip. Apakah setup ini menguntungkan?", "An EMA 20 pullback at 1 : 2 worked 34.7% of the time on H1, with a typical 19-pip stop. The spread is 1 pip. Is it profitable?"),
          options: [tx("Ya, 34,7% di atas batas impas 33,3%", "Yes, 34.7% is above the 33.3% break-even"), tx("Tidak jelas: keunggulannya sekitar +0,04R, sedangkan biaya 1 pip sudah 0,05R", "Unclear: the edge is about +0.04R, while 1 pip of cost is already 0.05R")],
          answer: 1,
          explain: tx("Biaya yang sama terasa lebih berat saat stop loss sempit. Setelah spread, keuntungan tipis itu habis.", "The same cost weighs more with a tight stop. After the spread, that thin edge is gone."),
        },
      ],
    },
    {
      kind: "table",
      head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
      rows: [
        [h("Masuk hanya karena harga menyentuh EMA", "Entering just because price touched an EMA"), h("Tunggu candle ditutup searah tren", "Wait for a candle to close with the trend")],
        [h("Memakai EMA di pasar sideways", "Using EMAs in a sideways market"), h("Cek dulu kemiringan EMA 50", "Check EMA 50's slope first")],
        [h("Mengganti periode sampai hasil masa lalu bagus", "Changing periods until the past looks good"), h("Pilih satu, lalu uji di data yang berbeda", "Pick one, then test it on different data")],
        [h("Memakai stop loss dengan pip yang selalu sama", "Always using the same stop in pips"), h("Sesuaikan dengan struktur dan pergerakan pair", "Fit it to structure and the pair's movement")],
        [h("Menambah banyak EMA di chart", "Adding lots of EMAs to the chart"), h("Dua atau tiga garis sudah cukup", "Two or three lines are enough")],
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum masuk", "Checklist before entering"),
      items: [
        tx("Kedua EMA miring ke arah yang sama", "Both EMAs slope the same way"),
        tx("Arah trade searah dengan tren", "The trade goes with the trend"),
        tx("Ada support atau resistance di dekat EMA", "There's support or resistance near the EMA"),
        tx("Candle konfirmasi sudah ditutup", "The confirming candle has closed"),
        tx("Stop loss, target, dan lot sudah dihitung", "Stop, target and lot are worked out"),
        tx("Tidak ada berita besar yang dekat", "No big news is near"),
        tx("Saya siap jika pullback ini menjadi pembalikan", "I'm ready if this pullback becomes a reversal"),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Data: harga historis 9 pair TRY-REX, 2011 sampai Desember 2026 (D1 mulai Desember 2010). Hari dimulai pukul 17.00 New York. Tren naik berarti EMA 20 di atas EMA 50 dan keduanya lebih tinggi daripada 5 candle sebelumnya. Pullback EMA 20 dihitung jika 5 candle sebelumnya tidak menyentuh garis itu, dan 10 candle untuk EMA 50. Stop loss ditambah jarak 10% dari rata-rata rentang 14 candle. Jika satu candle menyentuh target dan stop loss, dihitung gagal. Batasannya: uji ini menilai setup yang berdiri sendiri.",
        "Data: historical prices of TRY-REX's 9 pairs, 2011 to December 2026 (D1 from December 2010). Days start at 17:00 New York. An uptrend means EMA 20 above EMA 50 and both above their level 5 candles earlier. An EMA 20 pullback counts if the 5 candles before didn't touch the line, 10 candles for EMA 50. The stop gets an extra 10% of the 14-candle average range. If one candle touched both target and stop, it counts as a failure. Limit: this tests setups on their own.",
      ),
    },
  ],
  sources: [
    { title: "Moving Average Strategy", publisher: "Capital24", url: "https://capital24.org/en/academy/technical-analysis/moving-average-strategy/" },
    { title: "20/50 EMA Pullback Strategy", publisher: "PipLedger FX", url: "https://pipledgerfx.com/20-50-ema-pullback-strategy" },
    { title: "Moving Average Pullback Strategy", publisher: "4xNeuron", url: "https://www.4xneuron.com/learn/lesson/moving-average-pullback-strategy" },
    { title: "Exponential Moving Average (acuan rumus)", publisher: "FOREX.com", url: "https://www.forex.com/en-us/trading-guides/exponential-moving-average-definition-formula-and-usage/" },
  ],
  sourcesNote: tx("Pembanding: EsaFX, TPFx, HSB (2 artikel), Valbury, Forex Rewind, dan Gate.", "Also compared: EsaFX, TPFx, HSB (2 articles), Valbury, Forex Rewind and Gate."),
}

// ─── RSI ─────────────────────────────────────────────────────────────────

const rsiItems = [
  item("rsi", "exit30", tx("Sinyal 1: Keluar dari oversold", "Signal 1: Leaving oversold"), tx("RSI sempat di bawah 30, lalu naik lagi melewatinya. Penurunan yang tajam mulai mereda.", "RSI was below 30, then rose back through it. A sharp fall is easing."), [
    [R.feat, h("RSI naik melewati 30 dari bawah", "RSI rises through 30 from below")],
    [R.hint, h("Harga mungkin memantul naik", "Price may bounce up")],
    [R.slU, h("Di bawah lembah harga terakhir", "Below the last price trough")],
    [R.test, h("49,5% dari 3.416 sinyal. Semua candle: 50,0%", "49.5% of 3,416 signals. Every candle: 50.0%")],
  ], tx("Dalam tren turun yang kuat, RSI bisa keluar dari 30 lalu masuk lagi berkali-kali.", "In a strong downtrend, RSI can leave 30 and drop back in many times.")),
  item("rsi", "exit70", tx("Sinyal 2: Keluar dari overbought", "Signal 2: Leaving overbought"), tx("RSI sempat di atas 70, lalu turun lagi melewatinya. Kenaikan yang tajam mulai mereda.", "RSI was above 70, then fell back through it. A sharp rise is easing."), [
    [R.feat, h("RSI turun melewati 70 dari atas", "RSI falls through 70 from above")],
    [R.hint, h("Harga mungkin terkoreksi turun", "Price may pull back down")],
    [R.slU, h("Di atas puncak harga terakhir", "Above the last price peak")],
    [R.test, h("49,0% dari 3.505 sinyal. Semua candle: 49,8%", "49.0% of 3,505 signals. Every candle: 49.8%")],
  ], tx("RSI yang turun dari 82 ke 69 masih tergolong tinggi. Itu bisa berarti kenaikan hanya melambat.", "An RSI falling from 82 to 69 is still high. It may just mean the rise is slowing.")),
  item("rsi", "x50-up", tx("Sinyal 3: Menembus garis 50 ke atas", "Signal 3: Crossing 50 upward"), tx("RSI naik melewati 50. Rata-rata kenaikan mulai lebih besar daripada rata-rata penurunan.", "RSI rises through 50. Average gains are starting to outweigh average losses."), [
    [R.feat, h("RSI naik melewati 50 dari bawah", "RSI rises through 50 from below")],
    [R.hint, h("Momentum mulai condong naik", "Momentum is tilting up")],
    [R.slU, h("Di bawah lembah harga terakhir", "Below the last price trough")],
    [R.test, h("49,8% dari 12.241 sinyal. Semua candle: 50,0%", "49.8% of 12,241 signals. Every candle: 50.0%")],
  ], tx("RSI sangat sering bolak-balik di sekitar 50 saat pasar sideways.", "RSI flips around 50 very often in a sideways market.")),
  item("rsi", "x50-down", tx("Sinyal 4: Menembus garis 50 ke bawah", "Signal 4: Crossing 50 downward"), tx("RSI turun melewati 50. Rata-rata penurunan mulai lebih besar daripada rata-rata kenaikan.", "RSI falls through 50. Average losses are starting to outweigh average gains."), [
    [R.feat, h("RSI turun melewati 50 dari atas", "RSI falls through 50 from above")],
    [R.hint, h("Momentum mulai condong turun", "Momentum is tilting down")],
    [R.slU, h("Di atas puncak harga terakhir", "Above the last price peak")],
    [R.test, h("50,6% dari 12.245 sinyal. Semua candle: 49,8%", "50.6% of 12,245 signals. Every candle: 49.8%")],
  ], tx("Lebih cocok untuk menyaring arah daripada menentukan waktu masuk.", "Better for filtering direction than for timing an entry.")),
  item("rsi", "pb-up", tx("Sinyal 5: Pullback saat tren naik", "Signal 5: Pullback in an uptrend"), tx("Dalam tren naik, RSI sering tidak turun sampai 30. Koreksinya biasanya berhenti di sekitar 40 sampai 50 [1][2].", "In an uptrend, RSI often doesn't fall to 30. Pullbacks usually stop around 40 to 50 [1][2]."), [
    [R.feat, h("EMA 20 di atas EMA 50. RSI turun ke bawah 45 tanpa menyentuh 35, lalu naik lagi melewati 45", "EMA 20 above EMA 50. RSI dips below 45 without touching 35, then rises back through 45")],
    [R.hint, h("Tren naik mungkin berlanjut", "The uptrend may carry on")],
    [R.slU, h("Di bawah lembah harga terakhir", "Below the last price trough")],
    [R.test, h("48,8% dari 1.648 sinyal. Semua candle: 50,0%", "48.8% of 1,648 signals. Every candle: 50.0%")],
  ], tx("Jika RSI terus turun melewati 35, trennya mungkin sudah berubah.", "If RSI keeps falling through 35, the trend may have changed.")),
  item("rsi", "pb-down", tx("Sinyal 6: Pullback saat tren turun", "Signal 6: Pullback in a downtrend"), tx("Dalam tren turun, RSI sering tidak naik sampai 70. Koreksinya biasanya berhenti di sekitar 50 sampai 60 [1].", "In a downtrend, RSI often doesn't rise to 70. Pullbacks usually stop around 50 to 60 [1]."), [
    [R.feat, h("EMA 20 di bawah EMA 50. RSI naik ke atas 55 tanpa menyentuh 65, lalu turun lagi melewati 55", "EMA 20 below EMA 50. RSI rises above 55 without touching 65, then falls back through 55")],
    [R.hint, h("Tren turun mungkin berlanjut", "The downtrend may carry on")],
    [R.slU, h("Di atas puncak harga terakhir", "Above the last price peak")],
    [R.test, h("51,5% dari 1.593 sinyal. Semua candle: 49,8%", "51.5% of 1,593 signals. Every candle: 49.8%")],
  ], tx("Jika EMA 20 sudah mulai naik saat sinyal jual muncul, itu tanda trennya melemah.", "If EMA 20 is already turning up when the sell signal comes, the trend is weakening.")),
  item("rsi", "fs-up", tx("Sinyal 7: Failure swing naik", "Signal 7: Bullish failure swing"), tx("RSI keluar dari oversold, turun lagi tanpa masuk ke bawah 30, lalu menembus puncak RSI sebelumnya [3].", "RSI leaves oversold, dips again without going below 30, then breaks its previous peak [3]."), [
    [R.feat, h("RSI di bawah 30, naik membentuk puncak, turun tetapi tetap di atas 30, lalu melewati puncak itu", "RSI below 30, rises to a peak, dips but stays above 30, then passes that peak")],
    [R.hint, h("Tekanan jual gagal berlanjut", "Selling failed to carry on")],
    [R.slU, h("Di bawah lembah harga terakhir", "Below the last price trough")],
    [R.test, h("50,6% dari 1.540 sinyal. Semua candle: 50,0%", "50.6% of 1,540 signals. Every candle: 50.0%")],
  ], tx("Pola ini dilihat di garis RSI, bukan di harga.", "This pattern is read on the RSI line, not on price.")),
  item("rsi", "fs-down", tx("Sinyal 8: Failure swing turun", "Signal 8: Bearish failure swing"), tx("RSI keluar dari overbought, naik lagi tanpa masuk ke atas 70, lalu menembus lembah RSI sebelumnya [3].", "RSI leaves overbought, rises again without going above 70, then breaks its previous trough [3]."), [
    [R.feat, h("RSI di atas 70, turun membentuk lembah, naik tetapi tetap di bawah 70, lalu melewati lembah itu", "RSI above 70, falls to a trough, rises but stays below 70, then passes that trough")],
    [R.hint, h("Tekanan beli gagal berlanjut", "Buying failed to carry on")],
    [R.slU, h("Di atas puncak harga terakhir", "Above the last price peak")],
    [R.test, h("50,1% dari 1.600 sinyal. Semua candle: 49,8%", "50.1% of 1,600 signals. Every candle: 49.8%")],
  ], tx("Tembusnya bisa sangat tipis dan langsung berbalik. Tunggu candle ditutup.", "The break can be very thin and turn straight back. Wait for the candle to close.")),
  item("rsi", "div-bull", tx("Sinyal 9: Bullish divergence", "Signal 9: Bullish divergence"), tx("Harga membuat lembah yang lebih rendah, tetapi lembah RSI lebih tinggi.", "Price makes a lower low, but RSI makes a higher low."), [
    [R.feat, h("Lembah RSI pertama di sekitar 30, lalu lembah kedua lebih tinggi", "The first RSI trough near 30, the second higher")],
    [R.hint, h("Penurunan mulai kehilangan tenaga", "The fall is losing steam")],
    [R.slU, h("Di bawah lembah harga terakhir", "Below the last price trough")],
    [R.test, h("50,7% dari 1.457 sinyal. Semua candle: 50,0%", "50.7% of 1,457 signals. Every candle: 50.0%")],
  ], tx("Divergence bisa muncul beberapa kali sebelum harga benar-benar berbalik [4]. Anggap sebagai peringatan, bukan tanda masuk.", "Divergence can appear several times before price really turns [4]. Treat it as a warning, not an entry sign.")),
  item("rsi", "div-bear", tx("Sinyal 10: Bearish divergence", "Signal 10: Bearish divergence"), tx("Harga membuat puncak yang lebih tinggi, tetapi puncak RSI lebih rendah.", "Price makes a higher high, but RSI makes a lower high."), [
    [R.feat, h("Puncak RSI pertama di sekitar 70, lalu puncak kedua lebih rendah", "The first RSI peak near 70, the second lower")],
    [R.hint, h("Kenaikan mulai kehilangan tenaga", "The rise is losing steam")],
    [R.slU, h("Di atas puncak harga terakhir", "Above the last price peak")],
    [R.test, h("50,2% dari 1.477 sinyal. Semua candle: 49,8%", "50.2% of 1,477 signals. Every candle: 49.8%")],
  ], tx("Puncak kedua baru pasti setelah harga turun. Di uji ini sinyal dihitung 4 candle setelahnya.", "The second peak is only certain once price has fallen. In this test the signal counts 4 candles later.")),
]

export const rsiSignals: Lesson = {
  slug: "rsi-sinyal",
  level: 4,
  minutes: 9,
  title: tx("RSI per sinyal", "RSI, signal by signal"),
  summary: tx(
    "Sepuluh sinyal RSI dengan contoh nyata, kesalahan terbesar (menjual karena overbought), dan apa kata uji.",
    "Ten RSI signals with real examples, the biggest mistake (selling because it's overbought), and what the test shows.",
  ),
  material: ["Materi RSI per Sinyal"],
  blocks: [
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("RSI di atas 70 disebut overbought, di bawah 30 disebut oversold, dan 50 adalah garis tengah.", "RSI above 70 is called overbought, below 30 oversold, and 50 is the midline."),
        tx("Overbought berarti harga baru saja naik kuat. Itu bukan perintah untuk jual.", "Overbought means price has just risen strongly. It isn't an order to sell."),
        tx("Dalam tren kuat, RSI bisa bertahan di zona ekstrem sangat lama.", "In a strong trend, RSI can stay in an extreme zone for a very long time."),
        tx("Dalam uji di 9 pair, semua sinyalnya di H1 dan H4 mencapai target sekitar 50%, sama seperti masuk di candle mana pun.", "In a test on 9 pairs, every signal on H1 and H4 reached its target about 50% of the time, the same as entering on any candle."),
        tx("Pakai RSI untuk membaca kondisi, lalu cari alasan masuk dari harga.", "Use RSI to read conditions, then find your reason to enter in price."),
      ],
    },
    { kind: "related", slugs: ["rsi"] },
    {
      kind: "table",
      head: [tx("Bagian", "Part"), tx("Hitungan", "Working"), tx("Hasil", "Result")],
      rows: [
        [h("Rata-rata kenaikan", "Average gain"), h("(3,81 × 13 + 61,6) ÷ 14", "(3.81 × 13 + 61.6) ÷ 14"), h("7,94 pip", "7.94 pips")],
        [h("Rata-rata penurunan", "Average loss"), h("(13,66 × 13 + 0) ÷ 14", "(13.66 × 13 + 0) ÷ 14"), h("12,69 pip", "12.69 pips")],
        [h("RS", "RS"), h("7,94 ÷ 12,69", "7.94 ÷ 12.69"), h("0,626", "0.626")],
        [h("RSI", "RSI"), h("100 − (100 ÷ 1,626)", "100 − (100 ÷ 1.626)"), h("38,5", "38.5")],
      ],
      note: tx(
        "RS = rata-rata kenaikan ÷ rata-rata penurunan; RSI = 100 − (100 ÷ (1 + RS)). Periode bawaannya 14 candle, dan setelah nilai pertama rata-ratanya dihaluskan: (rata-rata sebelumnya × 13 + nilai terbaru) ÷ 14. Contoh GBPUSD H4, 18 Mei 2026: candle ini naik 61,6 pip, dan satu candle besar itu menaikkan RSI dari 21,8 menjadi 38,5.",
        "RS = average gain ÷ average loss; RSI = 100 − (100 ÷ (1 + RS)). The default period is 14 candles, and after the first value the averages are smoothed: (previous average × 13 + latest value) ÷ 14. Example, GBPUSD H4, 18 May 2026: this candle rose 61.6 pips, and that one big candle lifted RSI from 21.8 to 38.5.",
      ),
    },
    {
      kind: "table",
      head: [tx("RSI", "RSI"), tx("Artinya", "Meaning"), tx("Yang sering disalahartikan", "Often misread as")],
      rows: [
        [h("Di atas 70", "Above 70"), h("Kenaikan belakangan ini sangat dominan", "Recent gains strongly dominate"), h("\"Harga pasti turun\"", "\"Price will surely fall\"")],
        [h("Sekitar 50", "Around 50"), h("Kenaikan dan penurunan seimbang", "Gains and losses balance"), h("\"Tidak ada informasi\"", "\"No information\"")],
        [h("Di bawah 30", "Below 30"), h("Penurunan belakangan ini sangat dominan", "Recent losses strongly dominate"), h("\"Harga sudah murah\"", "\"Price is cheap\"")],
      ],
      note: tx(
        "RSI hanya mengukur seberapa berat sebelah gerakan harga, bukan apakah harganya mahal atau murah [2]. RSI 14 adalah pengaturan standar dan cukup untuk belajar. Periode pendek seperti 7 lebih cepat bereaksi tetapi lebih banyak sinyal palsu; periode panjang seperti 21 lebih halus tetapi lebih lambat. Batas 80 dan 20 kadang dipakai saat tren kuat. Nilai RSI bisa sedikit berbeda antar platform, dan nilai pada candle yang belum ditutup masih bisa berubah [5].",
        "RSI only measures how one-sided price movement is, not whether price is expensive or cheap [2]. RSI 14 is the standard setting and enough to learn with. A short period such as 7 reacts faster but gives more false signals; a long one such as 21 is smoother but slower. Bands of 80 and 20 are sometimes used in strong trends. RSI values can differ slightly between platforms, and a value on an unclosed candle can still change [5].",
      ),
    },
    { kind: "heading", text: tx("Kesalahan terbesar: menjual hanya karena overbought", "The biggest mistake: selling just because it's overbought") },
    { kind: "example", ids: ["rsi-overbought"] },
    {
      kind: "p",
      text: tx(
        "Harga akhirnya memang jatuh tajam. Tetapi trader yang menjual sejak awal kemungkinan besar sudah terkena stop loss jauh sebelum itu. Ini contoh paling ekstrem di data H4. Biasanya RSI hanya 2 candle berada di zona ekstrem, tetapi sekitar 1 dari 4 bertahan 5 candle atau lebih.",
        "Price did eventually fall sharply. But a trader who sold at the start was very likely stopped out long before. This is the most extreme case in the H4 data. Usually RSI spends only 2 candles in an extreme zone, but about 1 in 4 stays 5 candles or more.",
      ),
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Cara membaca halaman sinyal", "How to read a signal page"),
      text: tx(
        "Setiap sinyal punya dua contoh nyata H4. Kolom amber menandai candle saat sinyal muncul. Berhasil berarti target tercapai lebih dulu, dan gagal berarti batas rugi tersentuh lebih dulu. Jarak keduanya sama, yaitu 2 kali rata-rata rentang 14 candle. \"Semua candle\" adalah hasil jika kamu masuk di setiap candle tanpa melihat RSI. Contohnya sengaja dipilih yang jelas, jadi nilai peluangnya dari baris Hasil uji.",
        "Each signal has two real H4 examples. The amber column marks the candle where the signal appears. Worked means the target came first; failed means the loss limit came first. Both are the same distance away, 2 times the 14-candle average range. \"Every candle\" is the result of entering on every candle without looking at RSI. The examples were picked to be clear, so judge the odds from the Hasil uji row.",
      ),
    },
    { kind: "accordion", items: rsiItems },
    {
      kind: "table",
      head: [tx("Sinyal", "Signal"), tx("H1", "H1"), tx("H4", "H4"), tx("D1", "D1")],
      rows: [
        [h("Keluar dari 30 / 70", "Leaving 30 / 70"), h("49,8% ± 0,6", "49.8% ± 0.6"), h("49,3% ± 1,2", "49.3% ± 1.2"), h("50,2% ± 3,1", "50.2% ± 3.1")],
        [h("Garis 50", "The 50 line"), h("49,4% ± 0,3", "49.4% ± 0.3"), h("50,2% ± 0,6", "50.2% ± 0.6"), h("49,7% ± 1,5", "49.7% ± 1.5")],
        [h("Pullback dalam tren", "Pullback in a trend"), h("48,4% ± 0,8", "48.4% ± 0.8"), h("50,1% ± 1,7", "50.1% ± 1.7"), h("42,2% ± 4,3", "42.2% ± 4.3")],
        [h("Failure swing", "Failure swing"), h("51,0% ± 0,9", "51.0% ± 0.9"), h("50,4% ± 1,7", "50.4% ± 1.7"), h("42,5% ± 4,5", "42.5% ± 4.5")],
        [h("Divergence", "Divergence"), h("51,0% ± 0,9", "51.0% ± 0.9"), h("50,4% ± 1,8", "50.4% ± 1.8"), h("50,6% ± 4,9", "50.6% ± 4.9")],
      ],
      note: tx(
        "Persentase sinyal yang mencapai target lebih dulu, gabungan beli dan jual. Tanda ± adalah rentang ketidakpastian 95%. Belum termasuk spread. Di H1 dan H4 semuanya dekat 50%; selisih terbesarnya hanya 1 sampai 2 poin. Di D1, pullback dan failure swing justru lebih buruk, tetapi contohnya hanya sekitar 500, jadi jangan dibalik menjadi strategi baru.",
        "Share of signals that reached the target first, buys and sells combined. ± is the 95% uncertainty range. Spread not included. On H1 and H4 all are near 50%; the biggest gap is only 1 to 2 points. On D1, pullbacks and failure swings did worse, but with only about 500 examples, so don't flip them into a new strategy.",
      ),
    },
    {
      kind: "table",
      head: [tx("Kondisi pasar", "Market condition"), tx("Jumlah sinyal", "Signals"), tx("Berhasil", "Worked")],
      rows: [
        [h("Sideways (EMA 20 dan 50 rapat dan datar)", "Sideways (EMA 20 and 50 close and flat)"), h("1.160", "1,160"), h("50,3% ± 2,9", "50.3% ± 2.9")],
        [h("Trending", "Trending"), h("5.761", "5,761"), h("49,1% ± 1,3", "49.1% ± 1.3")],
      ],
      note: tx(
        "Apakah 70 dan 30 lebih baik saat sideways? Banyak sumber menyebut begitu, tetapi uji H4 tidak menunjukkan perbedaan yang jelas. Selisihnya masih dalam rentang ketidakpastian. Di H1 arahnya sama (51,3% dan 49,5%), tetapi terlalu kecil untuk menutup spread.",
        "Do 70 and 30 work better in sideways markets? Many sources say so, but the H4 test shows no clear difference. The gap is within the uncertainty range. On H1 it points the same way (51.3% and 49.5%), but too little to cover the spread.",
      ),
    },
    {
      kind: "points",
      title: tx("Lalu, untuk apa RSI?", "So what is RSI for?"),
      items: [
        tx("Menghindari mengejar harga. RSI yang sangat tinggi mengingatkan bahwa kenaikan sudah jauh.", "Not chasing price. A very high RSI reminds you the rise has gone far."),
        tx("Menilai kekuatan tren. RSI yang bertahan di atas 40 saat koreksi menunjukkan tren naik masih sehat.", "Judging trend strength. RSI holding above 40 in a pullback shows the uptrend is still healthy."),
        tx("Memberi peringatan. Divergence bisa jadi alasan untuk tidak menambah posisi.", "Giving a warning. Divergence can be a reason not to add to a position."),
      ],
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx("RSI USDJPY H4 baru saja naik ke 72 dalam uptrend yang kuat. Apa yang sebaiknya dilakukan?", "USDJPY's H4 RSI has just risen to 72 in a strong uptrend. What should you do?"),
          options: [tx("Sell, karena sudah overbought", "Sell, because it's overbought"), tx("Jangan jual hanya karena overbought; cek tren dan level dari harga", "Don't sell just because it's overbought; check trend and levels from price")],
          answer: 1,
          explain: tx("Overbought berarti harga baru naik kuat, bukan perintah jual. Dalam tren kuat RSI bisa bertahan di atas 70 sangat lama; di data H4 pernah 46 candle berturut-turut.", "Overbought means price has just risen strongly, not an order to sell. In a strong trend RSI can stay above 70 for a very long time; in the H4 data, once for 46 candles in a row."),
        },
        {
          scenario: tx("Harga membuat lembah lebih rendah, tetapi lembah RSI lebih tinggi. Bagaimana menyikapinya?", "Price makes a lower low but RSI a higher low. How do you treat it?"),
          options: [tx("Buy sekarang, divergence berarti pasti berbalik", "Buy now, divergence means a sure turn"), tx("Anggap sebagai peringatan; cari alasan masuk dari harga", "Treat it as a warning; look for an entry reason in price")],
          answer: 1,
          explain: tx("Divergence bisa muncul beberapa kali sebelum harga benar-benar berbalik [4], dan dalam uji hasilnya sekitar 50%. Pakai sebagai alasan untuk tidak menambah posisi, bukan tombol beli.", "Divergence can appear several times before price really turns [4], and tested results are around 50%. Use it as a reason not to add, not as a buy button."),
        },
        {
          scenario: tx("RSI dan MACD sama-sama memberi sinyal beli. Apakah itu dua bukti terpisah?", "RSI and MACD both give a buy signal. Are those two separate pieces of evidence?"),
          options: [tx("Ya, dua indikator berbeda", "Yes, two different indicators"), tx("Tidak, keduanya dihitung dari harga yang sama", "No, both are built from the same prices")],
          answer: 1,
          explain: tx("RSI dan MACD dihitung dari harga penutupan yang sama, jadi bukan dua bukti terpisah. Cari alasan lain dari struktur harga, level, dan rasio risiko.", "RSI and MACD come from the same closing prices, so they aren't two separate pieces of evidence. Look for other reasons in price structure, levels and the risk ratio."),
        },
      ],
    },
    {
      kind: "table",
      head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
      rows: [
        [h("Menjual karena RSI di atas 70", "Selling because RSI is above 70"), h("Cek tren dulu. Overbought bisa berlangsung lama", "Check the trend first. Overbought can last a long time")],
        [h("Menambah posisi rugi karena RSI makin ekstrem", "Adding to a loser because RSI is more extreme"), h("Tetapkan total risiko sejak awal", "Set the total risk from the start")],
        [h("Memaksakan garis divergence", "Forcing divergence lines"), h("Pakai hanya puncak atau lembah yang jelas", "Use only clear peaks or troughs")],
        [h("Mengganti periode sampai hasil masa lalu bagus", "Changing periods until the past looks good"), h("Pilih satu, lalu uji di data yang berbeda", "Pick one, then test it on different data")],
        [h("Memakai RSI dan MACD sebagai dua bukti", "Using RSI and MACD as two pieces of evidence"), h("Keduanya dihitung dari harga yang sama", "Both are built from the same prices")],
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum memakai sinyal", "Checklist before using a signal"),
      items: [
        tx("Kondisi pasar sudah jelas: trending atau sideways", "The market condition is clear: trending or sideways"),
        tx("Ada support atau resistance di dekat harga", "There's support or resistance near price"),
        tx("Candle sudah ditutup", "The candle has closed"),
        tx("Stop loss ditentukan dari struktur harga", "The stop comes from price structure"),
        tx("Rasio risiko dan hasilnya masuk akal", "The risk-to-reward ratio makes sense"),
        tx("Saya punya alasan masuk selain RSI", "I have a reason to enter besides RSI"),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Data: harga historis 9 pair TRY-REX, 2011 sampai Desember 2026. Hari dimulai pukul 17.00 New York. RSI memakai periode 14 dan penghalusan Wilder. Masuk di harga penutupan candle sinyal. Jika satu candle menyentuh target dan batas rugi, dihitung gagal. Failure swing harus selesai dalam 40 candle. Divergence memakai titik yang terpisah 8 sampai 60 candle, dengan RSI pertama di bawah 35 atau di atas 65. Batasannya: uji ini menilai sinyal yang berdiri sendiri.",
        "Data: historical prices of TRY-REX's 9 pairs, 2011 to December 2026. Days start at 17:00 New York. RSI uses period 14 and Wilder smoothing. Entry at the signal candle's close. If one candle touched both target and loss limit, it counts as a failure. A failure swing must finish within 40 candles. Divergence uses points 8 to 60 candles apart, with the first RSI under 35 or over 65. Limit: this tests signals on their own.",
      ),
    },
  ],
  sources: [
    { title: "RSI", publisher: "ForexBrokers101", url: "https://forexbrokers101.com/learn/charts-and-technical-analysis/rsi/" },
    { title: "RSI in Trending vs Ranging Markets", publisher: "SRA Quant", url: "https://www.sraquant.com/learn/rsi-in-trending-vs-ranging-markets" },
    { title: "Relative Strength Index", publisher: "Admiral Markets", url: "https://admiralmarkets.com/education/articles/forex-indicators/relative-strength-index-how-to-trade-with-an-rsi-indicator" },
    { title: "Indikator RSI MT5", publisher: "Komunitas Trader Indonesia", url: "https://komunitastraderindonesia.com/indikator-rsi-mt5/" },
    { title: "RSI Indicator", publisher: "Forex Study", url: "https://forex-study.com/glossary/rsi-indicator/" },
  ],
  sourcesNote: tx("Pembanding: Didimax, Pluang, Traze, Forex Trading Community, dan For Traders.", "Also compared: Didimax, Pluang, Traze, Forex Trading Community and For Traders."),
}

// ─── MACD ────────────────────────────────────────────────────────────────

const macdItems = [
  item("macd", "cross-up", tx("Sinyal 1: Crossover garis sinyal naik (bullish)", "Signal 1: Bullish signal-line crossover"), tx("Garis MACD memotong garis sinyal dari bawah ke atas. Tekanan turun mulai melemah.", "The MACD line crosses above the signal line. Downward pressure is easing."), [
    [R.feat, h("Garis MACD naik melewati garis sinyal. Histogram berubah dari negatif ke positif", "The MACD line rises through the signal line. The histogram turns from negative to positive")],
    [R.hint, h("Momentum mulai condong ke atas", "Momentum is tilting up")],
    [R.slU, h("Di bawah lembah terakhir", "Below the last trough")],
    [R.test, h("50,1% dari 8.867 sinyal. Semua candle: 50,0%", "50.1% of 8,867 signals. Every candle: 50.0%")],
  ], tx("Jika terjadi jauh di bawah nol, tren besarnya masih turun. Bisa jadi ini hanya koreksi sebentar.", "If it happens far below zero, the big trend is still down. It may be only a brief correction.")),
  item("macd", "cross-down", tx("Sinyal 2: Crossover garis sinyal turun (bearish)", "Signal 2: Bearish signal-line crossover"), tx("Garis MACD memotong garis sinyal dari atas ke bawah. Tekanan naik mulai melemah.", "The MACD line crosses below the signal line. Upward pressure is easing."), [
    [R.feat, h("Garis MACD turun melewati garis sinyal. Histogram berubah dari positif ke negatif", "The MACD line falls through the signal line. The histogram turns from positive to negative")],
    [R.hint, h("Momentum mulai condong ke bawah", "Momentum is tilting down")],
    [R.slU, h("Di atas puncak terakhir", "Above the last peak")],
    [R.test, h("48,8% dari 8.868 sinyal. Semua candle: 49,8%", "48.8% of 8,868 signals. Every candle: 49.8%")],
  ], tx("Setelah kenaikan kuat, MACD bisa turun hanya karena harga berhenti naik, bukan karena harga berbalik turun.", "After a strong rise, MACD can fall just because price stopped rising, not because it turned down.")),
  item("macd", "zero-up", tx("Sinyal 3: Garis nol, tembus ke atas", "Signal 3: Zero line, crossing up"), tx("Garis MACD naik melewati nol. Artinya EMA 12 naik melewati EMA 26.", "The MACD line rises through zero. That means EMA 12 rose through EMA 26."), [
    [R.feat, h("Garis MACD berubah dari negatif ke positif", "The MACD line turns from negative to positive")],
    [R.hint, h("Rata-rata jangka pendek lebih tinggi daripada jangka panjang", "The short average is above the long one")],
    [R.slU, h("Di bawah lembah terakhir", "Below the last trough")],
    [R.test, h("49,7% dari 3.875 sinyal. Semua candle: 50,0%", "49.7% of 3,875 signals. Every candle: 50.0%")],
  ], tx("Sinyal ini paling lambat. Saat muncul, harga biasanya sudah naik jauh dari lembahnya.", "This is the slowest signal. By the time it appears, price has usually risen well off its low.")),
  item("macd", "zero-down", tx("Sinyal 4: Garis nol, tembus ke bawah", "Signal 4: Zero line, crossing down"), tx("Garis MACD turun melewati nol. Artinya EMA 12 turun melewati EMA 26.", "The MACD line falls through zero. That means EMA 12 fell through EMA 26."), [
    [R.feat, h("Garis MACD berubah dari positif ke negatif", "The MACD line turns from positive to negative")],
    [R.hint, h("Rata-rata jangka pendek lebih rendah daripada jangka panjang", "The short average is below the long one")],
    [R.slU, h("Di atas puncak terakhir", "Above the last peak")],
    [R.test, h("49,2% dari 3.877 sinyal. Semua candle: 49,8%", "49.2% of 3,877 signals. Every candle: 49.8%")],
  ], tx("Lebih cocok untuk membaca arah tren daripada menentukan waktu masuk.", "Better for reading the trend's direction than for timing an entry.")),
  item("macd", "hist-neg", tx("Sinyal 5: Histogram, batang negatif mengecil", "Signal 5: Histogram, negative bars shrinking"), tx("Batang di bawah nol mulai memendek. Penurunan masih ada, tetapi melambat.", "The bars below zero start to shorten. The fall is still there, but slowing."), [
    [R.feat, h("Batang negatif lebih pendek dari sebelumnya, setelah tiga batang yang memanjang", "A negative bar shorter than the last, after three lengthening bars")],
    [R.hint, h("Tekanan turun melemah", "Downward pressure is easing")],
    [R.slU, h("Di bawah lembah terakhir", "Below the last trough")],
    [R.test, h("49,7% dari 13.272 sinyal. Semua candle: 50,0%", "49.7% of 13,272 signals. Every candle: 50.0%")],
  ], tx("Melambat tidak sama dengan berbalik. Batang bisa mengecil lalu memanjang lagi.", "Slowing isn't turning. Bars can shrink and then grow again.")),
  item("macd", "hist-pos", tx("Sinyal 6: Histogram, batang positif mengecil", "Signal 6: Histogram, positive bars shrinking"), tx("Batang di atas nol mulai memendek. Kenaikan masih ada, tetapi melambat.", "The bars above zero start to shorten. The rise is still there, but slowing."), [
    [R.feat, h("Batang positif lebih pendek dari sebelumnya, setelah tiga batang yang memanjang", "A positive bar shorter than the last, after three lengthening bars")],
    [R.hint, h("Tekanan naik melemah", "Upward pressure is easing")],
    [R.slU, h("Di atas puncak terakhir", "Above the last peak")],
    [R.test, h("50,2% dari 13.264 sinyal. Semua candle: 49,8%", "50.2% of 13,264 signals. Every candle: 49.8%")],
  ], tx("Batang yang mengecil tidak berarti harga sedang turun [4]. Harga bisa saja tetap naik dengan lebih pelan.", "Shrinking bars don't mean price is falling [4]. Price may still be rising, just more slowly.")),
  item("macd", "div-bull", tx("Sinyal 7: Bullish divergence", "Signal 7: Bullish divergence"), tx("Harga membuat lembah yang lebih rendah, tetapi lembah MACD lebih tinggi.", "Price makes a lower low, but MACD makes a higher low."), [
    [R.feat, h("Bandingkan dua lembah harga dengan dua lembah MACD di waktu yang sama", "Compare two price troughs with two MACD troughs at the same times")],
    [R.hint, h("Penurunan mulai kehilangan tenaga", "The fall is losing steam")],
    [R.slU, h("Di bawah lembah kedua", "Below the second trough")],
    [R.test, h("50,9% dari 1.648 sinyal. Semua candle: 50,0%", "50.9% of 1,648 signals. Every candle: 50.0%")],
  ], tx("Lembah kedua baru pasti setelah harga naik lagi. Di uji ini sinyal dihitung 4 candle setelahnya, bukan tepat di lembah.", "The second trough is only certain once price rises again. In this test the signal counts 4 candles later, not at the trough itself.")),
  item("macd", "div-bear", tx("Sinyal 8: Bearish divergence", "Signal 8: Bearish divergence"), tx("Harga membuat puncak yang lebih tinggi, tetapi puncak MACD lebih rendah.", "Price makes a higher high, but MACD makes a lower high."), [
    [R.feat, h("Bandingkan dua puncak harga dengan dua puncak MACD di waktu yang sama", "Compare two price peaks with two MACD peaks at the same times")],
    [R.hint, h("Kenaikan mulai kehilangan tenaga", "The rise is losing steam")],
    [R.slU, h("Di atas puncak kedua", "Above the second peak")],
    [R.test, h("51,5% dari 1.707 sinyal. Semua candle: 49,8%", "51.5% of 1,707 signals. Every candle: 49.8%")],
  ], tx("Dalam tren kuat, divergence bisa muncul berkali-kali sementara harga terus naik.", "In a strong trend, divergence can appear again and again while price keeps rising.")),
]

export const macdLesson: Lesson = {
  slug: "macd",
  level: 4,
  minutes: 9,
  title: tx("MACD: membaca momentum", "MACD: reading momentum"),
  summary: tx(
    "Komponen MACD, delapan sinyalnya dengan contoh nyata, masalah di pasar sideways, dan apa kata uji.",
    "MACD's parts, its eight signals with real examples, the trouble in sideways markets, and what the test shows.",
  ),
  material: ["Materi MACD per Sinyal"],
  blocks: [
    {
      kind: "p",
      text: tx(
        "MACD (Moving Average Convergence Divergence) menunjukkan jarak antara dua rata-rata harga. Indikator ini membantu melihat apakah pergerakan harga sedang menguat atau melemah.",
        "MACD (Moving Average Convergence Divergence) shows the gap between two price averages. It helps you see whether price movement is strengthening or weakening.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("MACD dihitung dari harga yang sudah lewat, jadi sinyalnya selalu terlambat.", "MACD is built from past prices, so its signals are always late."),
        tx("MACD punya tiga jenis sinyal utama: crossover, garis nol, dan divergence. Histogram membantu melihat perubahan lebih awal.", "MACD has three main kinds of signal: crossovers, the zero line and divergence. The histogram helps spot changes earlier."),
        tx("Dalam uji di 9 pair, semua sinyalnya mencapai target sekitar 50%, sama seperti masuk di candle mana pun.", "In a test on 9 pairs, every signal reached its target about 50% of the time, the same as entering on any candle."),
        tx("Di pasar sideways, sinyalnya sering bolak-balik dan merugikan.", "In sideways markets its signals flip back and forth and lose money."),
        tx("Pakai MACD untuk membaca kondisi, bukan sebagai tombol beli atau jual.", "Use MACD to read conditions, not as a buy or sell button."),
      ],
    },
    {
      kind: "table",
      head: [tx("Bagian", "Part"), tx("Rumus", "Formula"), tx("Yang ditunjukkan", "What it shows")],
      rows: [
        [h("Garis MACD", "MACD line"), h("EMA 12 − EMA 26", "EMA 12 − EMA 26"), h("Arah dan jarak dua rata-rata", "The two averages' direction and gap")],
        [h("Garis sinyal", "Signal line"), h("EMA 9 dari garis MACD", "EMA 9 of the MACD line"), h("Versi yang lebih halus", "A smoother version")],
        [h("Histogram", "Histogram"), h("Garis MACD − garis sinyal", "MACD line − signal line"), h("Jarak kedua garis", "The gap between the lines")],
        [h("Garis nol", "Zero line"), h("EMA 12 = EMA 26", "EMA 12 = EMA 26"), h("Batas positif dan negatif", "The boundary between positive and negative")],
      ],
      note: tx(
        "EMA adalah rata-rata bergerak yang memberi bobot lebih besar pada harga terbaru. Angka 12, 26, dan 9 adalah pengaturan bawaan. Di chart TRY-REX, garis MACD biru dan garis sinyal ungu muda.",
        "An EMA is a moving average that weights recent prices more. 12, 26 and 9 are the default settings. On TRY-REX charts, the MACD line is blue and the signal line light purple.",
      ),
    },
    {
      kind: "calc",
      title: tx("Hitungan pada candle 26 September 2025, saat garis MACD memotong garis sinyal ke atas", "On the candle of 26 September 2025, when the MACD line crossed above the signal line"),
      lines: [
        tx("EMA 12 = 1,33957 · EMA 26 = 1,34335", "EMA 12 = 1.33957 · EMA 26 = 1.34335"),
        tx("Garis MACD = 1,33957 − 1,34335 = −37,8 pip", "MACD line = 1.33957 − 1.34335 = −37.8 pips"),
        tx("Garis sinyal = −39,1 pip", "Signal line = −39.1 pips"),
        tx("Histogram = −37,8 − (−39,1) = +1,2 pip", "Histogram = −37.8 − (−39.1) = +1.2 pips"),
      ],
      note: tx(
        "Hasil dihitung dari angka yang belum dibulatkan. Perhatikan: histogram sudah positif, tetapi garis MACD masih negatif. Keduanya memakai garis nol yang sama di gambar, tetapi artinya berbeda.",
        "Worked from unrounded numbers. Note: the histogram is already positive while the MACD line is still negative. Both share the same zero line in the picture, but they mean different things.",
      ),
    },
    {
      kind: "points",
      title: tx("Hal yang perlu diketahui", "Things to know"),
      items: [
        tx("Tidak ada batas atas dan bawah. MACD tidak dipakai untuk menentukan overbought atau oversold [2].", "There's no upper or lower bound. MACD isn't used to call overbought or oversold [2]."),
        tx("Nilainya mengikuti harga pair. MACD 50 pip di GBPNZD tidak sama artinya dengan 50 pip di EURUSD.", "Its value follows the pair's price. A 50-pip MACD on GBPNZD doesn't mean the same as 50 pips on EURUSD."),
        tx("Angkanya bisa berbeda antar platform. MT5 memakai rata-rata sederhana (SMA) untuk garis sinyal, sedangkan banyak platform lain memakai EMA [1].", "Values can differ between platforms. MT5 uses a simple average (SMA) for the signal line, while many others use an EMA [1]."),
        tx("Tunggu candle ditutup. Crossover di candle yang masih berjalan bisa hilang lagi [4].", "Wait for the candle to close. A crossover on a running candle can disappear again [4]."),
      ],
    },
    {
      kind: "table",
      head: [tx("Sinyal", "Signal"), tx("Harga sudah bergerak", "Price had already moved")],
      rows: [
        [h("Histogram mengecil", "Shrinking histogram"), h("1,6 kali rata-rata rentang candle", "1.6 times the average candle range")],
        [h("Crossover garis sinyal", "Signal-line crossover"), h("2,5 kali", "2.5 times")],
        [h("Garis nol", "Zero line"), h("3,5 kali", "3.5 times")],
      ],
      note: tx(
        "Seberapa terlambat sinyalnya: seberapa jauh harga sudah bergerak dari lembah atau puncak terakhirnya saat sinyal muncul. Sinyal yang lebih cepat bukan berarti lebih baik. Semakin cepat sinyalnya, semakin sering muncul, dan hasil akhirnya tetap mirip.",
        "How late the signal is: how far price had already moved from its last trough or peak when the signal appeared. A faster signal isn't a better one. The faster it is, the more often it appears, and the end result stays much the same.",
      ),
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Cara membaca halaman sinyal", "How to read a signal page"),
      text: tx(
        "Setiap sinyal punya dua contoh nyata H4. Kolom amber menandai candle saat sinyal muncul. Berhasil berarti harga mencapai target lebih dulu; gagal berarti harga menyentuh batas rugi lebih dulu. Jarak keduanya sama, yaitu 2 kali rata-rata rentang 14 candle. Jika sinyalnya tidak berpengaruh, hasilnya sekitar 50%. \"Semua candle\" adalah hasil jika kamu masuk di setiap candle tanpa melihat MACD.",
        "Each signal has two real H4 examples. The amber column marks the candle where the signal appears. Worked means price reached the target first; failed means it hit the loss limit first. Both are the same distance, 2 times the 14-candle average range. If the signal had no effect, the result would be about 50%. \"Every candle\" is the result of entering on every candle without looking at MACD.",
      ),
    },
    { kind: "accordion", items: macdItems },
    { kind: "heading", text: tx("Masalah terbesar: pasar sideways", "The biggest problem: sideways markets") },
    { kind: "example", ids: ["macd-sideways"] },
    {
      kind: "p",
      text: tx(
        "Saat harga bergerak mendatar, kedua garis MACD saling berdekatan dan mudah berpotongan. Sinyal beli dan jual muncul bergantian tanpa arah. Ini disebut whipsaw. Contoh ini sengaja dipilih karena sangat buruk, tetapi masalahnya sering terjadi: di seluruh data, 29% crossover disusul crossover ke arah sebaliknya dalam 5 candle atau kurang.",
        "When price moves flat, the two MACD lines stay close and cross easily. Buy and sell signals alternate with no direction. This is called whipsaw. This example was picked because it's very bad, but the problem is common: across all the data, 29% of crossovers were followed by an opposite crossover within 5 candles.",
      ),
    },
    {
      kind: "points",
      title: tx("Cara mengenalinya", "How to recognise it"),
      items: [
        tx("Garis MACD dan garis sinyal hampir menempel di dekat nol.", "The MACD and signal lines almost touch near zero."),
        tx("Batang histogram pendek dan sering berganti tanda.", "Histogram bars are short and often switch sign."),
        tx("Harga bolak-balik di antara dua level yang sama.", "Price swings between the same two levels."),
      ],
    },
    {
      kind: "table",
      head: [tx("Sinyal", "Signal"), tx("H1", "H1"), tx("H4", "H4"), tx("D1", "D1")],
      rows: [
        [h("Crossover garis sinyal", "Signal-line crossover"), h("49,9% ± 0,4", "49.9% ± 0.4"), h("49,4% ± 0,7", "49.4% ± 0.7"), h("50,7% ± 1,8", "50.7% ± 1.8")],
        [h("Crossover searah EMA 200", "Crossover with EMA 200"), h("49,6% ± 0,5", "49.6% ± 0.5"), h("49,3% ± 1,0", "49.3% ± 1.0"), h("49,7% ± 2,6", "49.7% ± 2.6")],
        [h("Garis nol", "Zero line"), h("50,1% ± 0,6", "50.1% ± 0.6"), h("49,4% ± 1,1", "49.4% ± 1.1"), h("51,7% ± 2,7", "51.7% ± 2.7")],
        [h("Histogram mengecil", "Shrinking histogram"), h("48,8% ± 0,3", "48.8% ± 0.3"), h("50,0% ± 0,6", "50.0% ± 0.6"), h("49,4% ± 1,5", "49.4% ± 1.5")],
        [h("Divergence", "Divergence"), h("50,7% ± 0,8", "50.7% ± 0.8"), h("51,2% ± 1,7", "51.2% ± 1.7"), h("50,6% ± 4,5", "50.6% ± 4.5")],
      ],
      note: tx(
        "Persentase sinyal yang mencapai target lebih dulu, gabungan beli dan jual. Tanda ± adalah rentang ketidakpastian 95%. Belum termasuk spread. Semuanya dekat 50%; tidak ada sinyal yang unggul jelas di ketiga timeframe. Divergence sedikit di atas 50%, tetapi selisihnya sangat kecil dan mudah habis oleh spread. Menyaring crossover dengan EMA 200, yaitu hanya mengikuti tren besar, juga tidak menaikkan hasilnya.",
        "Share of signals that reached the target first, buys and sells combined. ± is the 95% uncertainty range. Spread not included. All are near 50%; no signal clearly leads on all three timeframes. Divergence is slightly above 50%, but by a very small margin that the spread easily eats. Filtering crossovers with EMA 200, following only the big trend, didn't improve the result either.",
      ),
    },
    {
      kind: "points",
      title: tx("Lalu, untuk apa MACD?", "So what is MACD for?"),
      items: [
        tx("Menilai kekuatan gerakan. Histogram yang memanjang berarti gerakan makin cepat, yang memendek berarti melambat.", "Judging a move's strength. A lengthening histogram means a faster move, a shortening one a slowing move."),
        tx("Membaca kondisi tren. MACD yang lama berada di satu sisi nol menunjukkan tren yang jelas [3].", "Reading the trend. MACD staying on one side of zero for a long time shows a clear trend [3]."),
        tx("Mengingatkan untuk berhati-hati. Divergence bisa jadi alasan untuk tidak menambah posisi. Swissquote, sebuah bank dan broker, juga menyarankan MACD dipakai untuk menilai kualitas gerakan, bukan untuk menebak arah [3].", "A reminder to be careful. Divergence can be a reason not to add to a position. Swissquote, a bank and broker, also suggests using MACD to judge a move's quality, not to guess direction [3]."),
      ],
    },
    {
      kind: "steps",
      title: tx("Cara memakainya", "How to use it"),
      items: [
        tx("Tentukan tren dan level penting dari harga dulu, tanpa melihat MACD.", "Set the trend and key levels from price first, without looking at MACD."),
        tx("Lihat MACD: apakah momentumnya mendukung atau melemah?", "Look at MACD: is momentum supporting or fading?"),
        tx("Cek apakah pasar sedang sideways. Jika ya, abaikan sinyalnya.", "Check whether the market is sideways. If so, ignore its signals."),
        tx("Tunggu candle ditutup.", "Wait for the candle to close."),
        tx("Tentukan stop loss dari struktur harga, bukan dari MACD.", "Set the stop from price structure, not from MACD."),
      ],
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx("Histogram MACD sudah positif, tetapi garis MACD masih di bawah nol. Apa artinya?", "The MACD histogram is already positive, but the MACD line is still below zero. What does it mean?"),
          options: [tx("Tren sudah naik", "The trend is up"), tx("Garis MACD baru melewati garis sinyal; EMA 12 masih di bawah EMA 26", "The MACD line has only just passed the signal line; EMA 12 is still below EMA 26")],
          answer: 1,
          explain: tx("Histogram mengukur jarak MACD ke garis sinyal, bukan ke nol. Cek garis MACD terhadap nol secara terpisah.", "The histogram measures MACD against the signal line, not against zero. Check the MACD line against zero separately."),
        },
        {
          scenario: tx("Dalam 50 candle terakhir garis MACD dan sinyal menempel di dekat nol dan sudah berpotongan 11 kali. Muncul crossover baru ke atas. Apa yang dilakukan?", "In the last 50 candles the MACD and signal lines have hugged zero and crossed 11 times. A new upward crossover appears. What do you do?"),
          options: [tx("Buy, ikuti crossover", "Buy, follow the crossover"), tx("Abaikan: ini whipsaw di pasar sideways", "Ignore it: this is whipsaw in a sideways market")],
          answer: 1,
          explain: tx("Garis yang menempel di dekat nol dan crossover yang sering adalah ciri sideways. Dalam kondisi ini, pilihan terbaik biasanya tidak memakai sinyal MACD.", "Lines hugging zero and frequent crossovers mark a sideways market. Then the best choice is usually not to use MACD signals."),
        },
      ],
    },
    {
      kind: "table",
      head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
      rows: [
        [h("Membeli atau menjual di setiap crossover", "Buying or selling at every crossover"), h("Cek tren, level, dan rasio risiko dulu", "Check trend, levels and the risk ratio first")],
        [h("Menganggap divergence pasti berbalik", "Treating divergence as a sure turn"), h("Anggap sebagai tanda melemah saja", "Treat it only as a sign of weakening")],
        [h("Menyamakan histogram positif dengan MACD positif", "Confusing a positive histogram with a positive MACD"), h("Cek garis MACD terhadap nol secara terpisah", "Check the MACD line against zero separately")],
        [h("Mengubah 12, 26, 9 sampai hasil masa lalu bagus", "Changing 12, 26, 9 until the past looks good"), h("Tetapkan pengaturan, lalu uji di data yang berbeda", "Fix the settings, then test on different data")],
        [h("Memakai MACD, RSI, dan moving average sebagai tiga konfirmasi", "Using MACD, RSI and a moving average as three confirmations"), h("Semuanya dihitung dari harga yang sama, jadi bukan tiga bukti terpisah", "All come from the same prices, so they aren't three separate pieces of evidence")],
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum memakai sinyal", "Checklist before using a signal"),
      items: [
        tx("Pasar sedang tidak sideways", "The market isn't sideways"),
        tx("Arah dan levelnya sudah jelas dari harga", "Direction and levels are clear from price"),
        tx("Candle sudah ditutup", "The candle has closed"),
        tx("Stop loss ditentukan dari struktur harga", "The stop comes from price structure"),
        tx("Rasio risiko dan hasilnya masuk akal", "The risk-to-reward ratio makes sense"),
        tx("Saya punya alasan masuk selain MACD", "I have a reason to enter besides MACD"),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Data: harga historis 9 pair TRY-REX, 2011 sampai Desember 2026. Hari dimulai pukul 17.00 New York. Garis sinyal memakai EMA 9. Masuk di harga penutupan candle sinyal. Target dan batas rugi berjarak sama. Jika satu candle menyentuh keduanya, dihitung gagal. Divergence memakai puncak atau lembah yang terpisah 8 sampai 60 candle, dan sinyalnya baru dihitung setelah titik kedua terkonfirmasi. Batasannya: uji ini menilai sinyal yang berdiri sendiri.",
        "Data: historical prices of TRY-REX's 9 pairs, 2011 to December 2026. Days start at 17:00 New York. The signal line uses EMA 9. Entry at the signal candle's close. Target and loss limit are equally far. If one candle touched both, it counts as a failure. Divergence uses peaks or troughs 8 to 60 candles apart, and the signal only counts once the second point is confirmed. Limit: this tests signals on their own.",
      ),
    },
  ],
  sources: [
    { title: "Cara Membaca MACD", publisher: "Forex-Basics.com", url: "https://forex-basics.com/id/analisis-teknikal/cara-membaca-macd/" },
    { title: "MACD", publisher: "BabyPips", url: "https://www.babypips.com/learn/forex/macd" },
    { title: "What Is the MACD Indicator", publisher: "Swissquote", url: "https://www.swissquote.com/en-ch/private/inspire/blog/technical-analysis/what-macd-indicator-and-how-should-traders-really-use-it" },
    { title: "MACD Indicator Explained", publisher: "CXM", url: "https://cxm.com/cis/en/blog/macd-indicator-explained/" },
  ],
  sourcesNote: tx(
    "Pembanding: CoinGlass, FOREX.com, IC Markets, dan StockCharts ChartSchool. Investopedia dan Forex for Starters tidak terbaca, jadi tidak dipakai.",
    "Also compared: CoinGlass, FOREX.com, IC Markets and StockCharts ChartSchool. Investopedia and Forex for Starters couldn't be read, so they weren't used.",
  ),
}
