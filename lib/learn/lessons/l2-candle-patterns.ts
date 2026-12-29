import type { Block, Lesson, Source, Text } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi Pola Candlestick per Pola" (Data Learn 101, Level 2): an
// introduction with the handout's test results, and the 18 patterns in three
// parts (one, two and three candles) so each page reads on a phone. The
// "Hasil uji" figures are the handout's, copied exactly. Each pattern's two
// real charts come from lib/learn/examples.json, found with the handout's
// rules; most are the handout's own examples, and their captions are
// computed from the candles.

const MATERIAL = "Materi Pola Candlestick per Pola"
const SOURCES: Source[] = [
  { title: "Candlestick Patterns (postingan pengguna)", publisher: "Binance Square", url: "https://www.binance.com/en/square/post/14943829021081" },
  { title: "Identifying Candlestick Patterns in Python (acuan rumus harami dan star)", publisher: "Stackademic", url: "https://blog.stackademic.com/a-guide-to-identifying-candlestick-patterns-in-python-using-ta-lib-and-custom-formulas-1b6ff4b0670f" },
  { title: "Single Candlestick Patterns", publisher: "BabyPips", url: "https://www.babypips.com/school/elementary/japanese-candle-sticks/lone-rangers-single-candlestick-patterns.html" },
  { title: "16 Candlestick Patterns Every Trader Should Know (artikel broker)", publisher: "IG", url: "https://www.ig.com/en/trading-strategies/16-candlestick-patterns-every-trader-should-know-NEW-180615" },
  { title: "Profitability of Candlestick Charting Patterns in the Stock Exchange of Thailand (SAGE Open, 2017)", publisher: "Tharavanij dkk.", url: "https://doi.org/10.1177/2158244017736799" },
  { title: "Piercing line dan dark cloud cover di forex (Cogent Economics & Finance, 2020)", publisher: "Alanazi dkk.", url: "https://ideas.repec.org/a/taf/oaefxx/v8y2020i1p1768648.html" },
]
const NOTE = tx("Data masa lalu tidak menjamin hasil di masa depan.", "Past data doesn't guarantee future results.")

type Row = [Text, Text]
const HEAD = [tx("Bagian", "Part"), tx("Penjelasan", "Detail")]
const n = (id: string, en: string) => tx(id, en)

/** One pattern's page, folded: what it means, its shape, the rules, two real charts, and what to watch. */
function pattern(key: string, title: Text, line: Text, rows: Row[], watch: Text) {
  const blocks: Block[] = [
    { kind: "sketch", name: `cs-${key}` },
    { kind: "table", head: HEAD, rows },
    { kind: "example", ids: [`cs-${key}-a`, `cs-${key}-b`] },
    { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: watch },
  ]
  return { title, summary: line, blocks }
}
const rows = (count: Text, after: Text, shape: Text, hint: Text, stop: Text, test: Text): Row[] => [
  [tx("Jumlah candle", "Candles"), count],
  [tx("Muncul setelah", "Appears after"), after],
  [tx("Bentuk", "Shape"), shape],
  [tx("Petunjuk", "Points to"), hint],
  [tx("Stop loss umum", "Usual stop loss"), stop],
  [tx("Hasil uji H4", "H4 test result"), test],
]
const ONE = tx("Satu", "One")
const TWO = tx("Dua", "Two")
const THREE = tx("Tiga", "Three")
const DOWN = tx("Downtrend", "A downtrend")
const UP = tx("Uptrend", "An uptrend")
const ANY = tx("Mana saja", "Anywhere")
const RISE = tx("Potensi naik", "A possible rise")
const FALL = tx("Potensi turun", "A possible fall")

const READ: Block = {
  kind: "callout",
  tone: "note",
  title: tx("Cara membaca halaman pola", "How to read a pattern page"),
  text: tx(
    "Setiap pola: arti, bentuk, aturan, lalu dua contoh nyata dari chart H4. Kolom amber menandai polanya, garis putus-putus abu-abu adalah harga penutupan pola, dan garis merah putus-putus adalah batas stop loss di ujung pola (belum ditambah jarak aman). Berhasil berarti harga bergerak sesuai petunjuk pola setelah 10 candle. Contoh sengaja dipilih yang jelas, jadi nilai peluangnya dari baris Hasil uji, bukan dari contohnya. \"Tanpa pola\" adalah hasil candle biasa dalam kondisi tren yang sama.",
    "Each pattern: its meaning, shape and rules, then two real H4 examples. The amber column marks the pattern, the grey dashed line is the pattern's closing price, and the red dashed line is the stop-loss limit at the pattern's end (before any safety margin). Worked means price moved the way the pattern points after 10 candles. The examples were picked to be clear, so judge the odds from the Hasil uji row, not from them. \"Without the pattern\" is the result of ordinary candles in the same trend condition.",
  ),
}

const singles = [
  pattern(
    "hammer",
    tx("Pola 1: Hammer", "Pattern 1: Hammer"),
    tx("Penjual sempat menekan harga jauh ke bawah, tetapi pembeli mengangkatnya lagi sebelum candle ditutup.", "Sellers pushed price well down, but buyers lifted it back before the candle closed."),
    rows(ONE, DOWN, n("Badan kecil di atas, ekor bawah minimal 2 kali badan [3][4]", "A small body at the top, a lower wick at least twice the body [3][4]"), RISE, n("Di bawah ekor hammer", "Below the hammer's wick"), n("51,0% dari 1.306 pola. Tanpa pola: 50,9%", "51.0% of 1,306 patterns. Without the pattern: 50.9%")),
    tx("Warna badan tidak terlalu penting. Yang utama letak badan dan panjang ekornya [3].", "The body's colour matters little. What counts is where the body sits and how long the wick is [3]."),
  ),
  pattern(
    "inverted-hammer",
    tx("Pola 2: Inverted hammer", "Pattern 2: Inverted hammer"),
    tx("Pembeli mulai mencoba mendorong harga naik setelah penurunan, walaupun belum berhasil bertahan.", "Buyers start trying to push price up after a fall, though they can't hold it yet."),
    rows(ONE, DOWN, n("Badan kecil di bawah, ekor atas panjang", "A small body at the bottom, a long upper wick"), RISE, n("Di bawah titik terendah candle", "Below the candle's low"), n("51,2% dari 1.038 pola. Tanpa pola: 50,9%", "51.2% of 1,038 patterns. Without the pattern: 50.9%")),
    tx("Ekor atasnya menunjukkan penjual masih ada. Tunggu candle berikutnya ditutup lebih tinggi.", "Its upper wick shows sellers are still there. Wait for the next candle to close higher."),
  ),
  pattern(
    "hanging-man",
    tx("Pola 3: Hanging man", "Pattern 3: Hanging man"),
    tx("Setelah harga naik, penjual tiba-tiba sempat menekan harga jauh ke bawah.", "After a rise, sellers suddenly pushed price well down."),
    rows(ONE, UP, n("Sama seperti hammer: badan kecil di atas, ekor bawah panjang", "Like a hammer: a small body at the top, a long lower wick"), FALL, n("Di atas titik tertinggi candle", "Above the candle's high"), n("49,6% dari 1.153 pola. Tanpa pola: 50,0%", "49.6% of 1,153 patterns. Without the pattern: 50.0%")),
    tx("Badannya dekat dengan titik tertinggi, jadi stop loss bisa hanya beberapa pip dan mudah tersentuh. Beri jarak yang wajar, lalu kecilkan lot.", "The body sits near the high, so the stop can be only a few pips and easy to hit. Give it a sensible distance, then make the lot smaller."),
  ),
  pattern(
    "shooting-star",
    tx("Pola 4: Shooting star", "Pattern 4: Shooting star"),
    tx("Pembeli sempat mendorong harga tinggi, tetapi penjual menekannya kembali.", "Buyers pushed price high, but sellers pressed it back down."),
    rows(ONE, UP, n("Sama seperti inverted hammer: badan kecil di bawah, ekor atas panjang", "Like an inverted hammer: a small body at the bottom, a long upper wick"), FALL, n("Di atas ekor", "Above the wick"), n("48,7% dari 1.239 pola. Tanpa pola: 50,0%", "48.7% of 1,239 patterns. Without the pattern: 50.0%")),
    tx("Bentuknya sama dengan inverted hammer. Yang membedakan hanya tren sebelumnya.", "It's the same shape as an inverted hammer. Only the trend before it is different."),
  ),
  pattern(
    "doji",
    tx("Pola 5: Doji", "Pattern 5: Doji"),
    tx("Pembeli dan penjual sama kuat. Harga ditutup hampir di tempat yang sama dengan harga buka.", "Buyers and sellers are equally strong. Price closes almost where it opened."),
    rows(ONE, ANY, n("Harga buka dan tutup hampir sama", "Open and close almost the same"), n("Pasar ragu, tidak menunjukkan arah", "The market hesitates; no direction"), n("Di luar ujung doji, di sisi yang berlawanan dengan arah trade", "Beyond the doji's end, on the side against your trade"), n("Harga naik setelah 50,2% dari 9.592 doji. Tanpa pola: 50,5%", "Price rose after 50.2% of 9,592 dojis. Without the pattern: 50.5%")),
    tx("Doji sangat sering muncul. Jangan masuk hanya karena doji. Tunggu harga keluar dari rentangnya. Kedua contoh muncul setelah penurunan dengan bentuk yang mirip, tetapi arahnya berlawanan.", "Dojis appear very often. Don't enter just because of one. Wait for price to leave its range. Both examples came after a fall and look alike, yet went opposite ways."),
  ),
  pattern(
    "dragonfly-doji",
    tx("Pola 6: Dragonfly doji", "Pattern 6: Dragonfly doji"),
    tx("Penjual menekan harga jauh ke bawah, lalu pembeli mengembalikannya ke harga buka.", "Sellers pushed price well down, then buyers brought it back to the open."),
    rows(ONE, DOWN, n("Doji dengan ekor bawah panjang, hampir tanpa ekor atas", "A doji with a long lower wick and almost no upper wick"), n("Potensi naik [1]", "A possible rise [1]"), n("Di bawah ekor", "Below the wick"), n("53,1% dari 98 pola. Tanpa pola: 50,9%", "53.1% of 98 patterns. Without the pattern: 50.9%")),
    tx("Pola ini jarang, jadi hasil ujinya belum bisa dijadikan pegangan.", "This pattern is rare, so its test result can't be relied on yet."),
  ),
  pattern(
    "gravestone-doji",
    tx("Pola 7: Gravestone doji", "Pattern 7: Gravestone doji"),
    tx("Pembeli mendorong harga tinggi, lalu penjual mengembalikannya ke harga buka.", "Buyers pushed price high, then sellers brought it back to the open."),
    rows(ONE, UP, n("Doji dengan ekor atas panjang, hampir tanpa ekor bawah", "A doji with a long upper wick and almost no lower wick"), n("Potensi turun [1]", "A possible fall [1]"), n("Di atas ekor", "Above the wick"), n("54,7% dari 75 pola. Tanpa pola: 50,0%", "54.7% of 75 patterns. Without the pattern: 50.0%")),
    tx("Ekornya bisa sangat panjang. Hitung dulu jarak stop loss sebelum menentukan lot.", "Its wick can be very long. Work out the stop distance before choosing the lot."),
  ),
  pattern(
    "marubozu",
    tx("Pola 8: Marubozu", "Pattern 8: Marubozu"),
    tx("Satu pihak menguasai candle dari awal sampai akhir.", "One side controls the candle from start to finish."),
    rows(ONE, ANY, n("Badan penuh, hampir tanpa ekor", "A full body with almost no wicks"), n("Bullish: pembeli dominan. Bearish: penjual dominan", "Bullish: buyers dominate. Bearish: sellers dominate"), n("Di ujung lain candle", "At the candle's other end"), n("Bullish: 53,5% dari 564 pola. Tanpa pola: 50,5%. Bearish: 47,7% dari 516 pola. Tanpa pola: 49,4%", "Bullish: 53.5% of 564 patterns. Without the pattern: 50.5%. Bearish: 47.7% of 516 patterns. Without the pattern: 49.4%")),
    tx("Candle-nya besar, jadi masuk setelahnya berarti stop loss jauh.", "The candle is big, so entering after it means a distant stop loss."),
  ),
]

const doubles = [
  pattern(
    "bullish-engulfing",
    tx("Pola 9: Bullish engulfing", "Pattern 9: Bullish engulfing"),
    tx("Pembeli mengambil alih dan menghapus seluruh penurunan candle sebelumnya.", "Buyers take over and wipe out the whole fall of the candle before."),
    rows(TWO, DOWN, n("Badan hijau menutupi seluruh badan merah sebelumnya", "A green body covering the whole red body before it"), RISE, n("Di bawah titik terendah kedua candle", "Below the low of both candles"), n("50,8% dari 6.375 pola. Tanpa pola: 50,8%", "50.8% of 6,375 patterns. Without the pattern: 50.8%")),
    tx("Yang harus tertutup adalah badannya, bukan ekornya.", "It's the body that must be covered, not the wick."),
  ),
  pattern(
    "bearish-engulfing",
    tx("Pola 10: Bearish engulfing", "Pattern 10: Bearish engulfing"),
    tx("Penjual mengambil alih dan menghapus seluruh kenaikan candle sebelumnya.", "Sellers take over and wipe out the whole rise of the candle before."),
    rows(TWO, UP, n("Badan merah menutupi seluruh badan hijau sebelumnya", "A red body covering the whole green body before it"), FALL, n("Di atas titik tertinggi kedua candle", "Above the high of both candles"), n("49,3% dari 6.457 pola. Tanpa pola: 50,0%", "49.3% of 6,457 patterns. Without the pattern: 50.0%")),
    tx("Kalau candle merahnya sudah sangat besar, harga masuk jadi jauh dari stop loss.", "If the red candle is already very big, the entry ends up far from the stop loss."),
  ),
  pattern(
    "bullish-harami",
    tx("Pola 11: Bullish harami", "Pattern 11: Bullish harami"),
    tx("Tekanan jual yang besar tiba-tiba berhenti.", "Heavy selling suddenly stops."),
    rows(TWO, DOWN, n("Badan merah besar, lalu badan hijau kecil di dalamnya", "A big red body, then a small green body inside it"), n("Tekanan jual melemah", "Selling pressure is fading"), n("Di bawah titik terendah kedua candle", "Below the low of both candles"), n("52,2% dari 3.396 pola. Tanpa pola: 50,8%", "52.2% of 3,396 patterns. Without the pattern: 50.8%")),
    tx("Harami kebalikan dari engulfing: candle keduanya lebih kecil. Ini tanda melemah, bukan tanda berbalik yang kuat.", "A harami is the reverse of an engulfing: the second candle is smaller. It's a sign of fading, not of a strong turn."),
  ),
  pattern(
    "bearish-harami",
    tx("Pola 12: Bearish harami", "Pattern 12: Bearish harami"),
    tx("Tekanan beli yang besar tiba-tiba berhenti.", "Heavy buying suddenly stops."),
    rows(TWO, UP, n("Badan hijau besar, lalu badan merah kecil di dalamnya", "A big green body, then a small red body inside it"), n("Tekanan beli melemah", "Buying pressure is fading"), n("Di atas titik tertinggi kedua candle", "Above the high of both candles"), n("50,0% dari 3.847 pola. Tanpa pola: 50,0%", "50.0% of 3,847 patterns. Without the pattern: 50.0%")),
    tx("Setelah harami, harga bisa saja hanya istirahat lalu melanjutkan tren.", "After a harami, price may just pause and then carry on with the trend."),
  ),
  pattern(
    "tweezer-bottom",
    tx("Pola 13: Tweezer bottom", "Pattern 13: Tweezer bottom"),
    tx("Harga dua kali mencoba turun ke level yang sama dan dua kali ditolak.", "Price tries twice to drop to the same level and is turned away twice."),
    rows(TWO, DOWN, n("Dua candle dengan harga terendah hampir sama", "Two candles with almost the same low"), RISE, n("Di bawah kedua titik terendah", "Below both lows"), n("50,8% dari 589 pola. Tanpa pola: 50,8%", "50.8% of 589 patterns. Without the pattern: 50.8%")),
    tx("Lebih berarti jika titik terendahnya berada di support yang sudah ada.", "It means more when the lows sit on an existing support."),
  ),
  pattern(
    "tweezer-top",
    tx("Pola 14: Tweezer top", "Pattern 14: Tweezer top"),
    tx("Harga dua kali mencoba naik ke level yang sama dan dua kali ditolak.", "Price tries twice to rise to the same level and is turned away twice."),
    rows(TWO, UP, n("Dua candle dengan harga tertinggi hampir sama", "Two candles with almost the same high"), FALL, n("Di atas kedua titik tertinggi", "Above both highs"), n("47,3% dari 691 pola. Tanpa pola: 50,0%", "47.3% of 691 patterns. Without the pattern: 50.0%")),
    tx("Lebih berarti jika titik tertingginya berada di resistance yang sudah ada.", "It means more when the highs sit on an existing resistance."),
  ),
]

const triples = [
  pattern(
    "morning-star",
    tx("Pola 15: Morning star", "Pattern 15: Morning star"),
    tx("Tekanan jual melemah, pasar ragu sebentar, lalu pembeli masuk.", "Selling fades, the market hesitates briefly, then buyers come in."),
    rows(THREE, DOWN, n("Merah besar, badan kecil, lalu hijau besar", "Big red, a small body, then big green"), RISE, n("Di bawah titik terendah ketiga candle", "Below the low of all three candles"), n("50,7% dari 511 pola. Tanpa pola: 50,8%", "50.7% of 511 patterns. Without the pattern: 50.8%")),
    tx("Candle ketiga sebaiknya ditutup di atas tengah badan candle pertama. Di forex, pola ini biasanya tanpa celah harga.", "The third candle should close above the middle of the first one's body. In forex this pattern usually has no price gaps."),
  ),
  pattern(
    "evening-star",
    tx("Pola 16: Evening star", "Pattern 16: Evening star"),
    tx("Tekanan beli melemah, pasar ragu sebentar, lalu penjual masuk.", "Buying fades, the market hesitates briefly, then sellers come in."),
    rows(THREE, UP, n("Hijau besar, badan kecil, lalu merah besar", "Big green, a small body, then big red"), FALL, n("Di atas titik tertinggi ketiga candle", "Above the high of all three candles"), n("50,1% dari 605 pola. Tanpa pola: 49,8%", "50.1% of 605 patterns. Without the pattern: 49.8%")),
    tx("Candle ketiga sebaiknya ditutup di bawah tengah badan candle pertama.", "The third candle should close below the middle of the first one's body."),
  ),
  pattern(
    "three-white-soldiers",
    tx("Pola 17: Three white soldiers", "Pattern 17: Three white soldiers"),
    tx("Pembeli menguasai tiga candle berturut-turut.", "Buyers control three candles in a row."),
    rows(THREE, n("Biasanya downtrend atau sideways", "Usually a downtrend or sideways market"), n("Tiga candle hijau besar, masing-masing ditutup lebih tinggi", "Three big green candles, each closing higher"), n("Pembeli kuat", "Strong buyers"), n("Di bawah titik terendah candle pertama", "Below the first candle's low"), n("53,4% dari 474 pola. Tanpa pola: 50,5%", "53.4% of 474 patterns. Without the pattern: 50.5%")),
    tx("Saat pola selesai, harga sudah naik jauh. Stop loss jadi lebar dan harga mudah terkoreksi.", "By the time the pattern is done, price has already risen a lot. The stop is wide and price can easily pull back."),
  ),
  pattern(
    "three-black-crows",
    tx("Pola 18: Three black crows", "Pattern 18: Three black crows"),
    tx("Penjual menguasai tiga candle berturut-turut.", "Sellers control three candles in a row."),
    rows(THREE, n("Biasanya uptrend atau sideways", "Usually an uptrend or sideways market"), n("Tiga candle merah besar, masing-masing ditutup lebih rendah", "Three big red candles, each closing lower"), n("Penjual kuat", "Strong sellers"), n("Di atas titik tertinggi candle pertama", "Above the first candle's high"), n("46,4% dari 336 pola. Tanpa pola: 49,4%", "46.4% of 336 patterns. Without the pattern: 49.4%")),
    tx("Saat pola selesai, harga sudah turun jauh. Hindari mengejar harga.", "By the time the pattern is done, price has already fallen a lot. Don't chase it."),
  ),
]

const PARTS = ["pola-candlestick-satu", "pola-candlestick-dua", "pola-candlestick-tiga"]

export const candlePatterns: Lesson = {
  slug: "pola-candlestick",
  level: 2,
  minutes: 8,
  title: tx("Pola candlestick: pengantar dan hasil uji", "Candlestick patterns: an introduction and the test results"),
  summary: tx(
    "Bentuk satu sampai tiga candle, cara memakainya, dan apa kata uji dengan data harga sungguhan.",
    "Shapes of one to three candles, how to use them, and what a test on real price data shows.",
  ),
  material: [MATERIAL],
  blocks: [
    {
      kind: "p",
      text: tx(
        "Pola candlestick adalah bentuk satu sampai tiga candle yang menggambarkan tarik-menarik antara pembeli dan penjual. Pelajaran ini menjelaskan cara memakainya, lalu mengujinya dengan data harga sungguhan. Ke-18 pola dibahas satu per satu di tiga bagian berikutnya.",
        "Candlestick patterns are shapes of one to three candles that show the tug of war between buyers and sellers. This lesson explains how to use them, then tests them on real price data. The 18 patterns are covered one by one in the next three parts.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Pola yang sama bisa berarti berbeda, tergantung tren sebelumnya. Hammer dan hanging man bentuknya sama persis.", "The same shape can mean different things, depending on the trend before it. A hammer and a hanging man look exactly alike."),
        tx("Pola menunjukkan kemungkinan, bukan kepastian.", "A pattern shows a possibility, not a certainty."),
        tx("Dalam uji pada 9 pair TRY-REX, pola yang berdiri sendiri hasilnya tidak lebih baik dari lempar koin.", "In a test on TRY-REX's 9 pairs, patterns on their own did no better than a coin toss."),
        tx("Pakai pola untuk membantu menentukan waktu masuk dan letak stop loss di area penting, bukan sebagai alasan tunggal untuk masuk.", "Use patterns to help time an entry and place a stop loss at an important area, not as the only reason to enter."),
      ],
    },
    {
      kind: "table",
      head: [tx("Bagian", "Part"), tx("Arti", "Meaning")],
      rows: [
        [tx("Badan (body)", "Body"), tx("Jarak antara harga buka dan tutup. Badan besar berarti satu pihak dominan.", "The distance between open and close. A big body means one side dominates.")],
        [tx("Ekor (shadow atau wick)", "Shadow or wick"), tx("Harga yang sempat dicapai, lalu ditolak.", "Prices reached, then rejected.")],
        [tx("Hijau (bullish)", "Green (bullish)"), tx("Harga tutup di atas harga buka.", "The close is above the open.")],
        [tx("Merah (bearish)", "Red (bearish)"), tx("Harga tutup di bawah harga buka.", "The close is below the open.")],
      ],
      note: tx("Pada gambar bentuk, candle abu-abu menunjukkan tren sebelum pola muncul.", "In the shape drawings, grey candles show the trend before the pattern."),
    },
    { kind: "related", slugs: ["candlestick-ohlc", "bullish-bearish"] },
    {
      kind: "callout",
      tone: "note",
      title: tx("Catatan untuk forex", "A note for forex"),
      text: tx(
        "Buku candlestick awalnya memakai pasar yang tutup setiap hari, sehingga sering ada celah harga antar candle. Forex buka hampir 24 jam, jadi celah itu jarang.",
        "Candlestick books were first written for markets that close every day, so there were often price gaps between candles. Forex is open almost 24 hours, so those gaps are rare.",
      ),
    },
    { kind: "heading", text: tx("Perbandingan semua pola", "All patterns compared") },
    {
      kind: "table",
      head: [tx("Pola", "Pattern"), tx("Jumlah", "Count"), tx("Berhasil", "Worked"), tx("Tanpa pola", "Without")],
      rows: [
        [tx("Hammer", "Hammer"), tx("1.306", "1,306"), tx("51,0% ± 2,7", "51.0% ± 2.7"), tx("50,9%", "50.9%")],
        [tx("Inverted hammer", "Inverted hammer"), tx("1.038", "1,038"), tx("51,2% ± 3,0", "51.2% ± 3.0"), tx("50,9%", "50.9%")],
        [tx("Hanging man", "Hanging man"), tx("1.153", "1,153"), tx("49,6% ± 2,9", "49.6% ± 2.9"), tx("50,0%", "50.0%")],
        [tx("Shooting star", "Shooting star"), tx("1.239", "1,239"), tx("48,7% ± 2,8", "48.7% ± 2.8"), tx("50,0%", "50.0%")],
        [tx("Doji (naik)", "Doji (up)"), tx("9.592", "9,592"), tx("50,2% ± 1,0", "50.2% ± 1.0"), tx("50,5%", "50.5%")],
        [tx("Dragonfly doji", "Dragonfly doji"), tx("98", "98"), tx("53,1% ± 9,9", "53.1% ± 9.9"), tx("50,9%", "50.9%")],
        [tx("Gravestone doji", "Gravestone doji"), tx("75", "75"), tx("54,7% ± 11,3", "54.7% ± 11.3"), tx("50,0%", "50.0%")],
        [tx("Marubozu bullish", "Bullish marubozu"), tx("564", "564"), tx("53,5% ± 4,1", "53.5% ± 4.1"), tx("50,5%", "50.5%")],
        [tx("Marubozu bearish", "Bearish marubozu"), tx("516", "516"), tx("47,7% ± 4,3", "47.7% ± 4.3"), tx("49,4%", "49.4%")],
        [tx("Bullish engulfing", "Bullish engulfing"), tx("6.375", "6,375"), tx("50,8% ± 1,2", "50.8% ± 1.2"), tx("50,8%", "50.8%")],
        [tx("Bearish engulfing", "Bearish engulfing"), tx("6.457", "6,457"), tx("49,3% ± 1,2", "49.3% ± 1.2"), tx("50,0%", "50.0%")],
        [tx("Bullish harami", "Bullish harami"), tx("3.396", "3,396"), tx("52,2% ± 1,7", "52.2% ± 1.7"), tx("50,8%", "50.8%")],
        [tx("Bearish harami", "Bearish harami"), tx("3.847", "3,847"), tx("50,0% ± 1,6", "50.0% ± 1.6"), tx("50,0%", "50.0%")],
        [tx("Tweezer bottom", "Tweezer bottom"), tx("589", "589"), tx("50,8% ± 4,0", "50.8% ± 4.0"), tx("50,8%", "50.8%")],
        [tx("Tweezer top", "Tweezer top"), tx("691", "691"), tx("47,3% ± 3,7", "47.3% ± 3.7"), tx("50,0%", "50.0%")],
        [tx("Morning star", "Morning star"), tx("511", "511"), tx("50,7% ± 4,3", "50.7% ± 4.3"), tx("50,8%", "50.8%")],
        [tx("Evening star", "Evening star"), tx("605", "605"), tx("50,1% ± 4,0", "50.1% ± 4.0"), tx("49,8%", "49.8%")],
        [tx("Three white soldiers", "Three white soldiers"), tx("474", "474"), tx("53,4% ± 4,5", "53.4% ± 4.5"), tx("50,5%", "50.5%")],
        [tx("Three black crows", "Three black crows"), tx("336", "336"), tx("46,4% ± 5,3", "46.4% ± 5.3"), tx("49,4%", "49.4%")],
      ],
      note: tx(
        "Pola diuji pada 9 pair TRY-REX di H4, dari Januari 2011 sampai Desember 2026. \"Berhasil\" berarti harga bergerak sesuai arah pola setelah 10 candle. \"Tanpa pola\" adalah hasil dari semua candle dengan tren sebelumnya yang sama. Tanda ± adalah rentang ketidakpastian 95%.",
        "Patterns tested on TRY-REX's 9 pairs on H4, January 2011 to December 2026. \"Worked\" means price moved the pattern's way after 10 candles. \"Without\" is the result for every candle with the same prior trend. ± is the 95% uncertainty range.",
      ),
    },
    {
      kind: "points",
      items: [
        tx("Hampir semua hasil berada di sekitar 50%. Selisihnya dengan kolom \"tanpa pola\" masih dalam batas kebetulan.", "Almost every result is around 50%. The gap to the \"without\" column is within chance."),
        tx("Dragonfly dan gravestone doji terlihat lebih tinggi, tetapi contohnya kurang dari 100. Rentang ketidakpastiannya sangat lebar.", "Dragonfly and gravestone dojis look higher, but there are fewer than 100 of each. Their uncertainty range is very wide."),
        tx("Pada 10 pola yang paling umum, menunggu satu candle konfirmasi juga tidak menaikkan hasilnya secara berarti.", "For the 10 most common patterns, waiting one candle for confirmation didn't improve the result meaningfully either."),
        tx("Angka ini belum dikurangi spread. Setelah biaya, hasilnya lebih rendah.", "These figures are before the spread. After costs, they're lower."),
      ],
    },
    {
      kind: "p",
      text: tx(
        "Yang diuji adalah pola yang berdiri sendiri. Uji ini tidak menilai pola yang digabung dengan support, resistance, atau manajemen risiko. Penelitian lain hasilnya beragam. Studi di bursa Thailand menemukan pola candlestick tidak bisa diandalkan untuk menebak arah [5]. Studi lain di forex menemukan dua pola tertentu menguntungkan, tetapi biaya spread sangat membebani hasilnya [6].",
        "What was tested is patterns on their own. The test doesn't judge patterns combined with support, resistance or risk management. Other research is mixed. A study on the Thai stock exchange found candlestick patterns unreliable for predicting direction [5]. Another forex study found two particular patterns profitable, but the spread cost weighed heavily on the result [6].",
      ),
    },
    {
      kind: "points",
      title: tx("Lalu, untuk apa mempelajarinya?", "So why learn them?"),
      items: [
        tx("Membaca cerita harga: ekor panjang menunjukkan penolakan, badan besar menunjukkan dominasi.", "Reading price's story: long wicks show rejection, big bodies show dominance."),
        tx("Menentukan waktu masuk, setelah tren dan levelnya sudah jelas.", "Timing an entry once the trend and the level are clear."),
        tx("Menentukan stop loss. Misalnya, di bawah ekor hammer. Jika harga menembusnya, ide trade-mu sudah salah.", "Placing a stop loss. Below a hammer's wick, for example. If price breaks it, your trade idea was wrong."),
      ],
    },
    {
      kind: "steps",
      title: tx("Cara memakai pola dengan benar", "How to use a pattern properly"),
      items: [
        tx("Lihat tren di timeframe lebih besar. Pola di tengah pasar sideways sering tidak berarti.", "Check the trend on a bigger timeframe. Patterns in the middle of a sideways market often mean nothing."),
        tx("Cek lokasinya. Apakah pola muncul di support, resistance, atau trendline?", "Check the location. Is the pattern at support, resistance or a trendline?"),
        tx("Tunggu candle ditutup. Hammer bisa berubah bentuk sebelum candle selesai.", "Wait for the candle to close. A hammer can change shape before the candle ends."),
        tx("Tentukan stop loss dulu, lalu hitung lot dan rasio risiko terhadap target.", "Set the stop loss first, then work out the lot and the risk-to-target ratio."),
        tx("Catat di jurnal. Setelah 30 sampai 50 trade, kamu bisa melihat hasil pola itu untuk dirimu sendiri.", "Note it in your journal. After 30 to 50 trades you can see how the pattern works for you."),
      ],
    },
    {
      kind: "table",
      head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
      rows: [
        [tx("Masuk hanya karena melihat satu pola", "Entering just because of one pattern"), tx("Cari alasan lain: tren, level, dan rasio risiko", "Look for other reasons: trend, level and risk ratio")],
        [tx("Mengabaikan tren sebelumnya", "Ignoring the prior trend"), tx("Hammer tanpa penurunan sebelumnya bukan hammer", "A hammer with no fall before it isn't a hammer")],
        [tx("Masuk sebelum candle ditutup", "Entering before the candle closes"), tx("Tunggu sampai candle selesai", "Wait until the candle has finished")],
        [tx("Mencari pola di M1 atau M5", "Hunting patterns on M1 or M5"), tx("Mulai dari H1 atau H4. Timeframe kecil penuh gerakan acak.", "Start from H1 or H4. Small timeframes are full of random moves.")],
        [tx("Menghafal puluhan pola", "Memorising dozens of patterns"), tx("Kuasai 4 sampai 6 pola dulu", "Master 4 to 6 patterns first")],
      ],
      note: tx("Untuk pemula, mulailah dengan hammer, shooting star, engulfing, doji, dan harami.", "For beginners, start with the hammer, shooting star, engulfing, doji and harami."),
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx(
            "Hammer muncul di tengah pasar yang bergerak mendatar, jauh dari support. Apa sikap yang paling tepat?",
            "A hammer appears in the middle of a sideways market, far from any support. What's the best stance?",
          ),
          options: [tx("Buy sekarang, hammer berarti naik", "Buy now, a hammer means up"), tx("Tunggu: tanpa penurunan sebelumnya dan tanpa level, polanya hampir tidak berarti", "Wait: with no fall before it and no level, the pattern means almost nothing"), tx("Sell, karena hammer di sideways berarti turun", "Sell, because a hammer in a range means down")],
          answer: 1,
          explain: tx(
            "Hammer butuh downtrend sebelumnya, dan pola lebih berarti di level penting. Uji pada 9 pair menunjukkan pola yang berdiri sendiri hasilnya sekitar lempar koin.",
            "A hammer needs a downtrend before it, and patterns mean more at an important level. The test on 9 pairs shows patterns on their own are about a coin toss.",
          ),
        },
        {
          scenario: tx(
            "Bullish engulfing berhasil 50,8% dari 6.375 pola, dan \"tanpa pola\" juga 50,8%. Apa artinya?",
            "A bullish engulfing worked 50.8% of 6,375 times, and \"without the pattern\" is also 50.8%. What does that mean?",
          ),
          options: [tx("Pola ini sangat akurat", "The pattern is very accurate"), tx("Pola ini sendirian tidak menambah peluang dibanding candle biasa", "On its own the pattern adds nothing over an ordinary candle"), tx("Pola ini lebih buruk dari lempar koin", "It's worse than a coin toss")],
          answer: 1,
          explain: tx(
            "Hasilnya sama dengan candle biasa dalam kondisi tren yang sama. Polanya tetap berguna untuk menentukan waktu masuk dan letak stop loss, bukan sebagai alasan tunggal.",
            "The result equals ordinary candles in the same trend. The pattern is still useful for timing and stop placement, not as the only reason.",
          ),
        },
        {
          scenario: tx(
            "Kamu melihat shooting star di resistance pada H4, tetapi candle-nya masih berjalan 2 jam lagi. Apa yang kamu lakukan?",
            "You see a shooting star at resistance on H4, but the candle still has 2 hours to run. What do you do?",
          ),
          options: [tx("Sell sekarang supaya tidak ketinggalan", "Sell now so you don't miss it"), tx("Tunggu candle ditutup, lalu cek stop loss dan rasionya", "Wait for the candle to close, then check the stop and the ratio"), tx("Pindah ke M5 untuk konfirmasi", "Switch to M5 to confirm")],
          answer: 1,
          explain: tx(
            "Bentuk candle bisa berubah sebelum ditutup. Tunggu candle selesai, tentukan stop loss di atas ekor, lalu hitung lot dan rasio risiko terhadap target.",
            "A candle's shape can change before it closes. Wait for it to finish, set the stop above the wick, then work out the lot and the risk-to-target ratio.",
          ),
        },
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum memakai pola", "Checklist before using a pattern"),
      items: [
        tx("Candle sudah ditutup", "The candle has closed"),
        tx("Ada tren yang jelas sebelum pola", "There's a clear trend before the pattern"),
        tx("Pola muncul di level penting", "The pattern is at an important level"),
        tx("Letak stop loss sudah jelas", "The stop-loss position is clear"),
        tx("Rasio risiko terhadap target masuk akal", "The risk-to-target ratio makes sense"),
        tx("Saya tetap mau mengambil trade ini walaupun polanya tidak ada", "I'd still take this trade even without the pattern"),
      ],
    },
    { kind: "related", text: tx("Ke-18 pola, satu per satu:", "The 18 patterns, one by one:"), slugs: PARTS },
    { kind: "practice", level: 2 },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Candle H4 dibentuk dari data H1 TRY-REX, dengan hari dimulai pukul 17.00 New York. Tren sebelum pola ditentukan dari harga dibanding rata-rata 20 candle dan harga 10 candle sebelumnya. Hammer dan sejenisnya: ekor minimal 2 kali badan, ekor lawan maksimal 10% rentang. Harami: badan kedua maksimal 60% badan pertama. Doji: badan maksimal 5% rentang. Marubozu: badan minimal 95% rentang. Tweezer: selisih ujung maksimal 5% rata-rata rentang candle. Doji, marubozu, soldiers, dan crows diuji tanpa syarat tren. Aturan yang berbeda akan memberi angka yang sedikit berbeda.",
        "H4 candles built from TRY-REX's H1 data, with the day starting at 17:00 New York. The trend before a pattern is judged from price against the 20-candle average and the price 10 candles earlier. Hammer and similar: wick at least twice the body, opposite wick at most 10% of the range. Harami: second body at most 60% of the first. Doji: body at most 5% of the range. Marubozu: body at least 95% of the range. Tweezer: ends within 5% of the average candle range. Doji, marubozu, soldiers and crows were tested without a trend condition. Different rules give slightly different figures.",
      ),
    },
  ],
  sources: SOURCES,
  sourcesNote: NOTE,
}

function part(slug: string, title: Text, summary: Text, items: ReturnType<typeof pattern>[], minutes: number): Lesson {
  return {
    slug,
    level: 2,
    minutes,
    title,
    summary,
    material: [MATERIAL],
    blocks: [READ, { kind: "accordion", items }, { kind: "related", slugs: ["pola-candlestick", ...PARTS.filter((p) => p !== slug)] }, { kind: "practice", level: 2 }],
    sources: SOURCES,
    sourcesNote: NOTE,
  }
}

export const candleSingles = part(
  "pola-candlestick-satu",
  tx("Pola satu candle", "One-candle patterns"),
  tx("Hammer, inverted hammer, hanging man, shooting star, doji, dragonfly, gravestone, dan marubozu.", "Hammer, inverted hammer, hanging man, shooting star, doji, dragonfly, gravestone and marubozu."),
  singles,
  8,
)
export const candleDoubles = part(
  "pola-candlestick-dua",
  tx("Pola dua candle", "Two-candle patterns"),
  tx("Engulfing, harami, dan tweezer, masing-masing versi bullish dan bearish.", "Engulfing, harami and tweezer, each in a bullish and a bearish version."),
  doubles,
  6,
)
export const candleTriples = part(
  "pola-candlestick-tiga",
  tx("Pola tiga candle", "Three-candle patterns"),
  tx("Morning star, evening star, three white soldiers, dan three black crows.", "Morning star, evening star, three white soldiers and three black crows."),
  triples,
  5,
)
