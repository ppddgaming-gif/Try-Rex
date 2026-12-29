import type { Block, Lesson, Source, Text } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi Chart Pattern per Pola" (Data Learn 101, Level 4), extending
// the existing "Pola harga" lesson: the 12 patterns in two parts (reversal,
// then continuation and two-way). "Hasil uji" figures are the handout's,
// copied exactly; each pattern's two real charts come from
// lib/learn/examples.json, found with the handout's method.

const MATERIAL = "Materi Chart Pattern per Pola"
const SOURCES: Source[] = [
  { title: "Chart Patterns", publisher: "ForexBrokerListing", url: "https://www.forexbrokerlisting.com/id/belajar/technical-analysis/chart-patterns/" },
  { title: "Cheat Sheet Chart Pattern", publisher: "HSB Investasi", url: "https://blog.hsb.co.id/forex/mengenal-cheat-sheet-chart-pattern-forex/" },
  { title: "Chart Patterns", publisher: "ForexMechanics", url: "https://forexmechanics.com/technical-analysis/chart-patterns/" },
  { title: "Chart Patterns Explained", publisher: "Blockwest", url: "https://blockwest.co/learn/chart-patterns-explained/" },
  { title: "Pattern Trading dan Strategi Entry", publisher: "Maxco", url: "https://www.maxco.co.id/blog-id/pattern-trading-dan-strategi-entry/" },
  { title: "10 Chart Patterns", publisher: "IG", url: "https://www.ig.com/uk/learn/trading/10-chart-patterns-every-trader-needs-to-know-190514" },
]
const NOTE = tx(
  "Pembanding: HSB (jenis chart pattern), ForexTradeLab, Quantsapp, TrendSpider, dan Finansialku. Artikel JavaFX tidak terbaca isinya, jadi tidak dipakai.",
  "Also compared: HSB (chart pattern types), ForexTradeLab, Quantsapp, TrendSpider and Finansialku. The JavaFX article couldn't be read, so it wasn't used.",
)

const HEAD = [tx("Bagian", "Part"), tx("Aturan", "Rule")]
function pattern(key: string, title: Text, line: Text, rows: [Text, Text, Text, Text, Text, Text], watch: Text) {
  const labels = [tx("Jenis", "Type"), tx("Ciri", "Features"), tx("Konfirmasi", "Confirmation"), tx("Stop loss umum", "Usual stop loss"), tx("Target", "Target"), tx("Hasil uji", "Test result")]
  const blocks: Block[] = [
    { kind: "sketch", name: `cp-${key}` },
    { kind: "table", head: HEAD, rows: rows.map((r, k) => [labels[k], r]) },
    { kind: "example", ids: [`cp-${key}-a`, `cp-${key}-b`] },
    { kind: "callout", tone: "note", title: tx("Perhatikan", "Watch out"), text: watch },
  ]
  return { title, summary: line, blocks }
}

const READ: Block = {
  kind: "callout",
  tone: "note",
  title: tx("Cara membaca halaman pola", "How to read a pattern page"),
  text: tx(
    "Di chart, garis tebal adalah pola, segitiga amber menandai candle yang menembus garis, dan garis amber putus-putus adalah target. B = bahu, K = kepala. Kedua contoh sengaja dipilih yang bentuknya jelas. Untuk menilai peluangnya, lihat baris Hasil uji: persentase pola yang mencapai target sebelum harga bergerak sejauh itu ke arah lawan.",
    "On the chart, the thick line is the pattern, the amber triangle marks the candle that broke the line, and the dashed amber line is the target. B = shoulder, K = head. Both examples were picked for their clear shape. To judge the odds, look at the Hasil uji row: the share of patterns that reached the target before price moved as far the other way.",
  ),
}
const h = (id: string, en: string) => tx(id, en)

const reversals = [
  pattern(
    "double-top",
    tx("Pola 1: Double top", "Pattern 1: Double top"),
    tx("Harga gagal melewati puncak yang sama dua kali. Pembeli mulai kehabisan tenaga.", "Price fails twice at the same high. Buyers are running out of steam."),
    [h("Reversal, turun", "Reversal, down"), h("Dua puncak hampir sejajar setelah harga naik", "Two nearly level peaks after a rise"), h("Candle ditutup di bawah lembah tengah", "A candle closes below the middle trough"), h("Di atas puncak kedua", "Above the second peak"), h("Jarak puncak ke lembah tengah, diproyeksikan dari titik tembus", "Peak to middle trough, projected from the break"), h("46% dari 228 pola H4 dan 49% dari 708 pola H1 mencapai target. 66% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "46% of 228 H4 and 49% of 708 H1 patterns reached the target. 66% of H4 breaks closed back across the line within 10 candles")],
    tx("Dua puncak saja belum cukup. Selama lembah tengah belum ditembus, harga masih bisa lanjut naik.", "Two peaks aren't enough. Until the middle trough breaks, price can still keep rising."),
  ),
  pattern(
    "double-bottom",
    tx("Pola 2: Double bottom", "Pattern 2: Double bottom"),
    tx("Harga gagal menembus lembah yang sama dua kali. Penjual mulai kehabisan tenaga.", "Price fails twice at the same low. Sellers are running out of steam."),
    [h("Reversal, naik", "Reversal, up"), h("Dua lembah hampir sejajar setelah harga turun", "Two nearly level troughs after a fall"), h("Candle ditutup di atas puncak tengah", "A candle closes above the middle peak"), h("Di bawah lembah kedua", "Below the second trough"), h("Jarak lembah ke puncak tengah, diproyeksikan dari titik tembus", "Trough to middle peak, projected from the break"), h("55% dari 226 pola H4 dan 49% dari 671 pola H1 mencapai target. 65% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "55% of 226 H4 and 49% of 671 H1 patterns reached the target. 65% of H4 breaks closed back across the line within 10 candles")],
    tx("Jangan membeli hanya karena lembah kedua sudah terbentuk. Tunggu puncak tengah ditembus.", "Don't buy just because a second trough has formed. Wait for the middle peak to break."),
  ),
  pattern(
    "head-and-shoulders",
    tx("Pola 3: Head and shoulders", "Pattern 3: Head and shoulders"),
    tx("Puncak ketiga gagal setinggi puncak kedua. Kenaikan mulai melemah.", "The third peak can't reach the second. The rise is weakening."),
    [h("Reversal, turun", "Reversal, down"), h("Tiga puncak, yang tengah (kepala) tertinggi", "Three peaks, the middle one (the head) highest"), h("Candle ditutup di bawah neckline", "A candle closes below the neckline"), h("Di atas bahu kanan", "Above the right shoulder"), h("Jarak kepala ke neckline, diproyeksikan dari titik tembus", "Head to neckline, projected from the break"), h("50% dari 42 pola H4 dan 43% dari 158 pola H1 mencapai target. 71% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "50% of 42 H4 and 43% of 158 H1 patterns reached the target. 71% of H4 breaks closed back across the line within 10 candles")],
    tx("Neckline sering miring. Ukur tinggi pola lurus ke bawah (vertikal) dari kepala ke neckline.", "The neckline is often sloped. Measure the height straight down (vertically) from the head to the neckline."),
  ),
  pattern(
    "inverse-head-and-shoulders",
    tx("Pola 4: Inverse head and shoulders", "Pattern 4: Inverse head and shoulders"),
    tx("Lembah ketiga tidak sedalam lembah kedua. Penurunan mulai melemah.", "The third trough isn't as deep as the second. The fall is weakening."),
    [h("Reversal, naik", "Reversal, up"), h("Tiga lembah, yang tengah (kepala) terendah", "Three troughs, the middle one (the head) lowest"), h("Candle ditutup di atas neckline", "A candle closes above the neckline"), h("Di bawah bahu kanan", "Below the right shoulder"), h("Jarak kepala ke neckline, diproyeksikan dari titik tembus", "Head to neckline, projected from the break"), h("50% dari 48 pola H4 dan 44% dari 161 pola H1 mencapai target. 60% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "50% of 48 H4 and 44% of 161 H1 patterns reached the target. 60% of H4 breaks closed back across the line within 10 candles")],
    tx("Bahu tidak harus sama persis, tetapi kepala harus jelas lebih rendah dari keduanya.", "The shoulders needn't match exactly, but the head must be clearly lower than both."),
  ),
  pattern(
    "rising-wedge",
    tx("Pola 5: Rising wedge", "Pattern 5: Rising wedge"),
    tx("Harga masih naik, tetapi setiap kenaikan makin pendek.", "Price is still rising, but each rise is shorter."),
    [h("Reversal, turun (bisa juga continuation)", "Reversal, down (can also be a continuation)"), h("Dua garis naik yang makin menyempit", "Two rising lines that converge"), h("Candle ditutup di bawah garis bawah", "A candle closes below the lower line"), h("Di atas garis atas", "Above the upper line"), h("Bagian terlebar wedge, diproyeksikan dari titik tembus", "The wedge's widest part, projected from the break"), h("49% dari 365 pola H4 dan 52% dari 987 pola H1 mencapai target. 60% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "49% of 365 H4 and 52% of 987 H1 patterns reached the target. 60% of H4 breaks closed back across the line within 10 candles")],
    tx("Kedua garis harus sama-sama naik. Jika garis atasnya datar, itu ascending triangle.", "Both lines must rise. If the upper line is flat, it's an ascending triangle."),
  ),
  pattern(
    "falling-wedge",
    tx("Pola 6: Falling wedge", "Pattern 6: Falling wedge"),
    tx("Harga masih turun, tetapi setiap penurunan makin pendek.", "Price is still falling, but each fall is shorter."),
    [h("Reversal, naik (bisa juga continuation)", "Reversal, up (can also be a continuation)"), h("Dua garis turun yang makin menyempit", "Two falling lines that converge"), h("Candle ditutup di atas garis atas", "A candle closes above the upper line"), h("Di bawah garis bawah", "Below the lower line"), h("Bagian terlebar wedge, diproyeksikan dari titik tembus", "The wedge's widest part, projected from the break"), h("53% dari 348 pola H4 dan 50% dari 953 pola H1 mencapai target. 58% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "53% of 348 H4 and 50% of 953 H1 patterns reached the target. 58% of H4 breaks closed back across the line within 10 candles")],
    tx("Kedua garis harus sama-sama turun. Target dari bagian terlebar bisa sangat jauh, jadi cek apakah masih masuk akal.", "Both lines must fall. A target from the widest part can be very far, so check it still makes sense."),
  ),
]

const continuations = [
  pattern(
    "bull-flag",
    tx("Pola 7: Bull flag", "Pattern 7: Bull flag"),
    tx("Harga naik tajam, istirahat sebentar, lalu mencoba lanjut naik.", "Price rises sharply, rests briefly, then tries to carry on up."),
    [h("Continuation, naik", "Continuation, up"), h("Kenaikan tajam (tiang), lalu saluran kecil yang turun pelan", "A sharp rise (the pole), then a small channel drifting down"), h("Candle ditutup di atas garis atas bendera", "A candle closes above the flag's upper line"), h("Di bawah bendera", "Below the flag"), h("Panjang tiang, diproyeksikan dari titik tembus", "The pole's length, projected from the break"), h("55% dari 321 pola H4 dan 50% dari 2.081 pola H1 mencapai target. 69% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "55% of 321 H4 and 50% of 2,081 H1 patterns reached the target. 69% of H4 breaks closed back across the line within 10 candles")],
    tx("Benderanya harus pendek dan rapi. Jika koreksinya sudah lebih dari setengah tiang, polanya melemah.", "The flag must be short and tidy. If the pullback is more than half the pole, the pattern weakens."),
  ),
  pattern(
    "bear-flag",
    tx("Pola 8: Bear flag", "Pattern 8: Bear flag"),
    tx("Harga turun tajam, istirahat sebentar, lalu mencoba lanjut turun.", "Price falls sharply, rests briefly, then tries to carry on down."),
    [h("Continuation, turun", "Continuation, down"), h("Penurunan tajam (tiang), lalu saluran kecil yang naik pelan", "A sharp fall (the pole), then a small channel drifting up"), h("Candle ditutup di bawah garis bawah bendera", "A candle closes below the flag's lower line"), h("Di atas bendera", "Above the flag"), h("Panjang tiang, diproyeksikan dari titik tembus", "The pole's length, projected from the break"), h("47% dari 343 pola H4 dan 47% dari 1.959 pola H1 mencapai target. 68% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "47% of 343 H4 and 47% of 1,959 H1 patterns reached the target. 68% of H4 breaks closed back across the line within 10 candles")],
    tx("Penurunan tajam sering terjadi karena berita. Setelah itu arah harga bisa cepat berubah.", "Sharp falls often come from news. Afterwards price can change direction quickly."),
  ),
  pattern(
    "ascending-triangle",
    tx("Pola 9: Ascending triangle", "Pattern 9: Ascending triangle"),
    tx("Pembeli berani masuk di harga yang makin tinggi, tetapi penjual bertahan di satu level.", "Buyers step in at ever higher prices, but sellers hold one level."),
    [h("Continuation, naik", "Continuation, up"), h("Garis atas datar, lembah makin naik", "A flat top line, rising troughs"), h("Candle ditutup di atas garis atas", "A candle closes above the top line"), h("Di bawah lembah terakhir", "Below the last trough"), h("Bagian terlebar segitiga, diproyeksikan dari titik tembus", "The triangle's widest part, projected from the break"), h("50% dari 70 pola H4 dan 46% dari 221 pola H1 mencapai target. 64% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "50% of 70 H4 and 46% of 221 H1 patterns reached the target. 64% of H4 breaks closed back across the line within 10 candles")],
    tx("Jangan masuk sebelum tembus. Dalam uji ini, pola ini lebih sering tembus ke bawah daripada ke atas.", "Don't enter before the break. In this test the pattern broke down more often than up."),
  ),
  pattern(
    "descending-triangle",
    tx("Pola 10: Descending triangle", "Pattern 10: Descending triangle"),
    tx("Penjual berani masuk di harga yang makin rendah, tetapi pembeli bertahan di satu level.", "Sellers step in at ever lower prices, but buyers hold one level."),
    [h("Continuation, turun", "Continuation, down"), h("Garis bawah datar, puncak makin turun", "A flat bottom line, falling peaks"), h("Candle ditutup di bawah garis bawah", "A candle closes below the bottom line"), h("Di atas puncak terakhir", "Above the last peak"), h("Bagian terlebar segitiga, diproyeksikan dari titik tembus", "The triangle's widest part, projected from the break"), h("48% dari 81 pola H4 dan 51% dari 242 pola H1 mencapai target. 65% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "48% of 81 H4 and 51% of 242 H1 patterns reached the target. 65% of H4 breaks closed back across the line within 10 candles")],
    tx("Jangan masuk sebelum tembus. Dalam uji ini, pola ini lebih sering tembus ke atas daripada ke bawah.", "Don't enter before the break. In this test the pattern broke up more often than down."),
  ),
  pattern(
    "symmetrical-triangle",
    tx("Pola 11: Symmetrical triangle", "Pattern 11: Symmetrical triangle"),
    tx("Pembeli dan penjual sama kuat, sehingga harga makin menyempit.", "Buyers and sellers are equally strong, so price narrows."),
    [h("Bilateral, dua arah", "Two-way"), h("Puncak makin turun, lembah makin naik", "Falling peaks, rising troughs"), h("Candle ditutup di luar salah satu garis", "A candle closes outside either line"), h("Di seberang garis lainnya", "Beyond the other line"), h("Bagian terlebar segitiga, diproyeksikan dari titik tembus", "The triangle's widest part, projected from the break"), h("58% dari 295 pola H4 dan 49% dari 977 pola H1 mencapai target. 60% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "58% of 295 H4 and 49% of 977 H1 patterns reached the target. 60% of H4 breaks closed back across the line within 10 candles")],
    tx("Jangan menebak arahnya. Siapkan rencana untuk naik dan turun.", "Don't guess the direction. Have a plan for both up and down."),
  ),
  pattern(
    "rectangle",
    tx("Pola 12: Rectangle", "Pattern 12: Rectangle"),
    tx("Harga bolak-balik di antara dua level sampai salah satunya ditembus.", "Price swings between two levels until one of them breaks."),
    [h("Continuation, bisa dua arah", "Continuation, either way"), h("Garis atas dan garis bawah sama-sama datar", "Flat top and bottom lines"), h("Candle ditutup di luar kotak", "A candle closes outside the box"), h("Di seberang kotak, atau di dalamnya", "Beyond the box's far side, or inside it"), h("Tinggi kotak, diproyeksikan dari titik tembus", "The box's height, projected from the break"), h("50% dari 30 pola H4 dan 50% dari 72 pola H1 mencapai target. 70% penembusan H4 ditutup kembali melewati garis dalam 10 candle", "50% of 30 H4 and 50% of 72 H1 patterns reached the target. 70% of H4 breaks closed back across the line within 10 candles")],
    tx("Contohnya di data sangat sedikit, jadi angka ujinya belum bisa dijadikan pegangan.", "There are very few examples in the data, so its test figure can't be relied on yet."),
  ),
]

const COMPARE: Block = {
  kind: "table",
  head: [tx("Pola (arah tembus)", "Pattern (break)"), tx("H4", "H4"), tx("Target dulu", "Target first"), tx("H1", "H1"), tx("Target dulu", "Target first"), tx("Balik*", "Back*")],
  rows: [
    [h("Double top (turun)", "Double top (down)"), h("228", "228"), h("46% ± 6", "46% ± 6"), h("708", "708"), h("49% ± 4", "49% ± 4"), h("66%", "66%")],
    [h("Double bottom (naik)", "Double bottom (up)"), h("226", "226"), h("55% ± 6", "55% ± 6"), h("671", "671"), h("49% ± 4", "49% ± 4"), h("65%", "65%")],
    [h("Head and shoulders (turun)", "Head and shoulders (down)"), h("42", "42"), h("50% ± 15", "50% ± 15"), h("158", "158"), h("43% ± 8", "43% ± 8"), h("71%", "71%")],
    [h("Inverse H&S (naik)", "Inverse H&S (up)"), h("48", "48"), h("50% ± 14", "50% ± 14"), h("161", "161"), h("44% ± 8", "44% ± 8"), h("60%", "60%")],
    [h("Rising wedge (turun)", "Rising wedge (down)"), h("365", "365"), h("49% ± 5", "49% ± 5"), h("987", "987"), h("52% ± 3", "52% ± 3"), h("60%", "60%")],
    [h("Falling wedge (naik)", "Falling wedge (up)"), h("348", "348"), h("53% ± 5", "53% ± 5"), h("953", "953"), h("50% ± 3", "50% ± 3"), h("58%", "58%")],
    [h("Bull flag (naik)", "Bull flag (up)"), h("321", "321"), h("55% ± 5", "55% ± 5"), h("2.081", "2,081"), h("50% ± 2", "50% ± 2"), h("69%", "69%")],
    [h("Bear flag (turun)", "Bear flag (down)"), h("343", "343"), h("47% ± 5", "47% ± 5"), h("1.959", "1,959"), h("47% ± 2", "47% ± 2"), h("68%", "68%")],
    [h("Ascending triangle (naik)", "Ascending triangle (up)"), h("70", "70"), h("50% ± 12", "50% ± 12"), h("221", "221"), h("46% ± 7", "46% ± 7"), h("64%", "64%")],
    [h("Descending triangle (turun)", "Descending triangle (down)"), h("81", "81"), h("48% ± 11", "48% ± 11"), h("242", "242"), h("51% ± 6", "51% ± 6"), h("65%", "65%")],
    [h("Symmetrical triangle (dua arah)", "Symmetrical triangle (either)"), h("295", "295"), h("58% ± 6", "58% ± 6"), h("977", "977"), h("49% ± 3", "49% ± 3"), h("60%", "60%")],
    [h("Rectangle (dua arah)", "Rectangle (either)"), h("30", "30"), h("50% ± 18", "50% ± 18"), h("72", "72"), h("50% ± 12", "50% ± 12"), h("70%", "70%")],
  ],
  note: tx(
    "Pertanyaannya: setelah tembus, apakah harga bergerak sejauh tinggi pola ke arah tembus lebih dulu, atau sejauh itu ke arah lawan? Jika pola tidak berpengaruh, hasilnya sekitar 50%. Kolom H4 dan H1 berisi jumlah pola. *Balik = penembusan H4 yang ditutup kembali melewati garis dalam 10 candle. Belum termasuk spread.",
    "The question: after the break, does price move the pattern's height in the break's direction first, or as far the other way? If the pattern had no effect, the result would be about 50%. The H4 and H1 columns are pattern counts. *Back = H4 breaks that closed back across the line within 10 candles. Spread not included.",
  ),
}

const METHOD: Block = {
  kind: "callout",
  tone: "note",
  title: tx("Sumber dan metode", "Sources and method"),
  text: tx(
    "Data: harga historis 9 pair TRY-REX, 2011 sampai Desember 2026. Hari dimulai pukul 17.00 New York. Volume tidak dipakai karena forex spot tidak punya volume terpusat. Cara uji: komputer mencari puncak dan lembah, lalu mencocokkannya dengan aturan bentuk yang tetap. Pola hanya dihitung setelah candle ditutup di luar garis, tanpa melihat harga sesudahnya. Hasil dihitung dari harga penutupan itu. Pola yang belum selesai dalam 600 candle tidak dihitung. Tanda ± adalah rentang ketidakpastian 95%; rentang aslinya bisa lebih lebar karena beberapa pair bergerak bersamaan. Batasannya: aturan lain bisa memberi angka berbeda, dan uji ini tidak menilai konteks seperti support/resistance atau berita.",
    "Data: historical prices of TRY-REX's 9 pairs, 2011 to December 2026. Days start at 17:00 New York. Volume isn't used because spot forex has no central volume. Method: a computer finds peaks and troughs and matches them against fixed shape rules. A pattern only counts once a candle closes outside the line, without looking at later prices. Results are measured from that close. Patterns not finished within 600 candles aren't counted. ± is the 95% uncertainty range; the real range may be wider because some pairs move together. Limits: other rules can give different figures, and the test doesn't judge context such as support/resistance or news.",
  ),
}

const CASES: Block = {
  kind: "case",
  items: [
    {
      scenario: tx(
        "Double top terbentuk dan candle baru saja ditutup di bawah lembah tengah. Entry 1,1700, stop loss di atas puncak kedua 1,1820, target 1,1599. Apa yang perlu dicek dulu?",
        "A double top has formed and a candle has just closed below the middle trough. Entry 1.1700, stop above the second peak at 1.1820, target 1.1599. What do you check first?",
      ),
      options: [tx("Tidak perlu cek, polanya sudah terkonfirmasi", "Nothing, the pattern is confirmed"), tx("Rasio risiko: 120 pip risiko untuk 101 pip target, 1 : 0,84", "The risk ratio: 120 pips of risk for a 101-pip target, 1 : 0.84"), tx("Apakah RSI di atas 70", "Whether RSI is above 70")],
      answer: 1,
      explain: tx(
        "Dengan rasio 1 : 0,84 kamu perlu menang sekitar 54% hanya untuk impas, sebelum spread. Padahal di uji ini double top H4 mencapai target 46%. Inilah alasan rasio harus dihitung sebelum masuk. Sebagian trader menunggu retest supaya stop loss lebih dekat.",
        "At 1 : 0.84 you'd need to win about 54% just to break even, before spread. Yet in this test the H4 double top reached its target 46% of the time. That's why the ratio is worked out before entering. Some traders wait for a retest so the stop can be closer.",
      ),
    },
    {
      scenario: tx(
        "Ada dua lembah sejajar setelah penurunan, tetapi puncak tengah belum ditembus. Apa sikapmu?",
        "There are two level troughs after a fall, but the middle peak hasn't broken. What's your stance?",
      ),
      options: [tx("Buy sekarang, double bottom sudah jadi", "Buy now, the double bottom is done"), tx("Tunggu candle ditutup di atas puncak tengah", "Wait for a candle to close above the middle peak")],
      answer: 1,
      explain: tx("Pola baru terkonfirmasi setelah candle ditutup di luar garis. Sebelum itu, harga masih bisa turun lagi.", "A pattern is only confirmed once a candle closes outside the line. Until then, price can still fall again."),
    },
    {
      scenario: tx(
        "Symmetrical triangle sedang menyempit dan kamu yakin akan tembus ke atas. Apa yang sebaiknya dilakukan?",
        "A symmetrical triangle is narrowing and you're sure it'll break up. What should you do?",
      ),
      options: [tx("Buy sebelum tembus supaya harga lebih baik", "Buy before the break for a better price"), tx("Siapkan rencana untuk dua arah dan tunggu candle ditutup di luar garis", "Plan for both directions and wait for a close outside a line")],
      answer: 1,
      explain: tx("Symmetrical triangle adalah pola dua arah. Jangan menebak arahnya; siapkan rencana naik dan turun.", "A symmetrical triangle is two-way. Don't guess the direction; plan for up and down."),
    },
  ],
}

const COMMON: Block[] = [
  {
    kind: "table",
    head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
    rows: [
      [h("Masuk sebelum candle ditutup", "Entering before the candle closes"), h("Tunggu penutupan di luar garis", "Wait for a close outside the line")],
      [h("Mencari pola pembalikan tanpa ada tren", "Looking for reversals with no trend"), h("Pastikan ada tren yang bisa berbalik", "Make sure there's a trend to reverse")],
      [h("Mengubah garis supaya polanya cocok", "Redrawing lines to fit the pattern"), h("Tetapkan garis sebelum harga menembus", "Fix the lines before price breaks")],
      [h("Menganggap target pasti tercapai", "Assuming the target will be reached"), h("Siapkan stop loss dan rencana jika gagal", "Have a stop loss and a plan if it fails")],
      [h("Hanya mengingat pola yang berhasil", "Remembering only the patterns that worked"), h("Catat semua pola di jurnal, termasuk yang gagal", "Log every pattern in your journal, failures too")],
    ],
  },
  {
    kind: "points",
    title: tx("Checklist sebelum masuk", "Checklist before entering"),
    items: [
      tx("Polanya terlihat jelas tanpa dipaksakan", "The pattern is clear without forcing it"),
      tx("Tren sebelumnya sesuai dengan jenis polanya", "The prior trend fits the pattern type"),
      tx("Candle sudah ditutup di luar garis", "A candle has closed outside the line"),
      tx("Stop loss dan target sudah ditentukan", "The stop loss and target are set"),
      tx("Rasio risiko dan hasilnya masuk akal", "The risk-to-reward ratio makes sense"),
      tx("Tidak ada berita besar yang dekat", "No big news is near"),
      tx("Saya siap jika pola ini gagal", "I'm ready if this pattern fails"),
    ],
  },
]

export const reversalPatterns: Lesson = {
  slug: "pola-harga-reversal",
  level: 4,
  minutes: 9,
  title: tx("Chart pattern: pola pembalikan", "Chart patterns: reversal patterns"),
  summary: tx(
    "Double top dan bottom, head and shoulders, dan wedge, dengan contoh nyata dan seberapa sering targetnya tercapai.",
    "Double tops and bottoms, head and shoulders and wedges, with real examples and how often their targets were reached.",
  ),
  material: [MATERIAL],
  blocks: [
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Pola baru dianggap terkonfirmasi setelah candle ditutup di luar garis. Sumbu yang menembus belum cukup [1].", "A pattern only counts as confirmed once a candle closes outside the line. A wick poking through isn't enough [1]."),
        tx("Pola memberi tiga hal: titik masuk, batas salah (stop loss), dan perkiraan target.", "A pattern gives three things: an entry, a point where you're wrong (the stop loss), and a rough target."),
        tx("Dalam uji data 9 pair, sebagian besar pola mencapai target sekitar separuh kesempatan, mirip lempar koin.", "In a test on 9 pairs, most patterns reached their target about half the time, much like a coin toss."),
        tx("Jadi pola adalah alat untuk menyusun rencana, bukan ramalan arah.", "So a pattern is a tool for building a plan, not a forecast of direction."),
      ],
    },
    {
      kind: "table",
      head: [tx("Keluarga", "Family"), tx("Arti menurut teori", "What theory says"), tx("Contoh", "Examples")],
      rows: [
        [h("Reversal", "Reversal"), h("Tren mungkin berakhir dan berbalik", "The trend may end and turn"), h("Double top/bottom, head and shoulders, wedge", "Double top/bottom, head and shoulders, wedge")],
        [h("Continuation", "Continuation"), h("Harga istirahat, lalu tren berlanjut", "Price rests, then the trend carries on"), h("Flag, pennant, ascending/descending triangle, rectangle", "Flag, pennant, ascending/descending triangle, rectangle")],
        [h("Bilateral", "Bilateral"), h("Bisa tembus ke dua arah", "Can break either way"), h("Symmetrical triangle", "Symmetrical triangle")],
      ],
      note: tx(
        "Pengelompokan ini tidak kaku. Wedge juga bisa menjadi pola penerus, tergantung tren sebelumnya [2]. Neckline adalah garis yang menghubungkan dua lembah di antara bahu dan kepala, atau dua puncak pada pola terbalik. Pennant mirip flag, tetapi jedanya berbentuk segitiga kecil. Triple top/bottom mirip double, dengan tiga puncak atau lembah.",
        "The grouping isn't rigid. A wedge can also be a continuation, depending on the trend before it [2]. The neckline joins the two troughs between the shoulders and head, or the two peaks in the inverted pattern. A pennant is like a flag, but its pause is a small triangle. Triple tops/bottoms are like doubles with three peaks or troughs.",
      ),
    },
    {
      kind: "callout",
      tone: "definition",
      title: tx("Menghitung target", "Working out the target"),
      text: tx(
        "Ukur tinggi pola, lalu proyeksikan dari titik tembus. Untuk flag, yang diukur adalah panjang tiangnya. Untuk segitiga dan wedge, ukur bagian terlebar [3]. Untuk wedge, ada juga sumber yang memakai titik awal wedge sebagai target [4]. Target hanya perkiraan, pasar tidak wajib mencapainya.",
        "Measure the pattern's height, then project it from the break. For a flag, measure the pole. For triangles and wedges, the widest part [3]. For wedges, some sources use the wedge's starting point as the target [4]. A target is only an estimate; the market needn't reach it.",
      ),
    },
    { kind: "related", slugs: ["pola-harga"] },
    READ,
    { kind: "accordion", items: reversals },
    { kind: "heading", text: tx("Perbandingan semua pola", "All patterns compared") },
    COMPARE,
    {
      kind: "points",
      items: [
        tx("Hampir semuanya dekat 50%. Tidak ada pola yang unggul di H4 sekaligus di H1.", "Almost all are near 50%. No pattern leads on both H4 and H1."),
        tx("Symmetrical triangle terlihat bagus di H4 (58%), tetapi hanya 49% di H1 dengan contoh tiga kali lebih banyak. Kemungkinan besar itu kebetulan.", "The symmetrical triangle looks good on H4 (58%), but only 49% on H1 with three times as many examples. Most likely chance."),
        tx("Segitiga tidak selalu tembus ke arah teori. Dalam uji ini, ascending triangle justru lebih sering tembus ke bawah. Ini bisa dipengaruhi cara komputer menggambar polanya.", "Triangles don't always break the way theory says. In this test the ascending triangle broke down more often. That may be down to how the computer draws the pattern."),
        tx("Angka seperti \"akurasi di atas 65%\" beredar di internet, tetapi sumber yang memuatnya tidak menjelaskan cara menghitungnya [5]. Statistik terkenal dari Bulkowski berasal dari saham Amerika, jadi tidak otomatis berlaku untuk forex [3].", "Figures like \"over 65% accuracy\" circulate online, but the sources carrying them don't explain how they were worked out [5]. Bulkowski's well-known statistics come from US stocks, so they don't automatically apply to forex [3]."),
      ],
    },
    {
      kind: "table",
      head: [tx("Bagian", "Part"), tx("Harga", "Price"), tx("Jarak", "Distance")],
      rows: [
        [h("Entry sell (penutupan candle)", "Sell entry (candle close)"), h("1,1700", "1.1700"), h("—", "—")],
        [h("Stop loss", "Stop loss"), h("1,1820", "1.1820"), h("120 pip", "120 pips")],
        [h("Target", "Target"), h("1,1599", "1.1599"), h("101 pip", "101 pips")],
        [h("Rasio risiko : hasil", "Risk : reward"), h("", ""), h("1 : 0,84", "1 : 0.84")],
      ],
      note: tx(
        "Contoh rencana dari chart nyata: double top EURUSD H4, tembus 5 Januari 2026, stop loss sekitar 12 pip di atas puncak kedua. Walaupun trade ini mencapai target, rasionya di bawah 1 : 1. Dengan rasio itu kamu perlu menang sekitar 54% hanya untuk impas, sebelum spread, padahal double top H4 mencapai target 46%. Sebagian trader menunggu harga kembali ke garis (retest) supaya stop loss lebih dekat. Risikonya, harga kadang langsung pergi tanpa kembali.",
        "A plan from a real chart: a EURUSD H4 double top that broke on 5 January 2026, with the stop about 12 pips above the second peak. Although the trade reached its target, the ratio is below 1 : 1. At that ratio you'd need to win about 54% just to break even, before spread, yet the H4 double top reached its target 46% of the time. Some traders wait for price to come back to the line (a retest) so the stop is closer. The risk is that price sometimes leaves without coming back.",
      ),
    },
    {
      kind: "steps",
      title: tx("Langkah memakai chart pattern", "Steps for using a chart pattern"),
      items: [
        tx("Lihat tren di timeframe besar dulu, misalnya D1 atau H4.", "Check the trend on a big timeframe first, D1 or H4 say."),
        tx("Cari pola yang langsung terlihat. Jika harus dipaksa, lewati saja [6].", "Look for patterns that are obvious. If you have to force it, skip it [6]."),
        tx("Gambar garisnya, lalu tentukan titik tembus, stop loss, dan target.", "Draw the lines, then set the break point, stop loss and target."),
        tx("Tunggu candle ditutup di luar garis.", "Wait for a candle to close outside the line."),
        tx("Hitung rasionya. Jika terlalu kecil, tunggu retest atau lewati.", "Work out the ratio. If it's too small, wait for a retest or skip it."),
        tx("Tentukan lot dari jarak stop loss, dan cek jadwal berita besar.", "Size the lot from the stop distance, and check for big news."),
      ],
    },
    CASES,
    ...COMMON,
    { kind: "related", slugs: ["pola-harga-lanjutan"] },
    { kind: "practice", level: 4 },
    METHOD,
  ],
  sources: SOURCES,
  sourcesNote: NOTE,
}

export const continuationPatterns: Lesson = {
  slug: "pola-harga-lanjutan",
  level: 4,
  minutes: 8,
  title: tx("Chart pattern: pola lanjutan dan dua arah", "Chart patterns: continuation and two-way patterns"),
  summary: tx(
    "Flag, segitiga, dan rectangle, dengan contoh nyata dan hasil uji pada 9 pair.",
    "Flags, triangles and rectangles, with real examples and test results on 9 pairs.",
  ),
  material: [MATERIAL],
  blocks: [
    READ,
    { kind: "accordion", items: continuations },
    { kind: "heading", text: tx("Perbandingan semua pola", "All patterns compared") },
    COMPARE,
    {
      kind: "steps",
      title: tx("Latihan dengan Akun Demo TRY-REX", "Practice in the TRY-REX Demo Account"),
      items: [
        tx("Pilih satu pola saja dan tulis aturannya: garis, konfirmasi, stop loss, target.", "Pick just one pattern and write its rules: lines, confirmation, stop loss, target."),
        tx("Tandai polanya sebelum harga menembus, lalu simpan screenshot.", "Mark the pattern before price breaks, then save a screenshot."),
        tx("Catat hasilnya dalam R untuk minimal 30 pola, termasuk yang gagal.", "Log the result in R for at least 30 patterns, failures included."),
        tx("Hitung expectancy-nya, lalu putuskan apakah pola itu layak kamu pakai.", "Work out its expectancy, then decide whether the pattern is worth using."),
      ],
    },
    ...COMMON,
    { kind: "related", slugs: ["pola-harga-reversal", "pola-harga", "expectancy"] },
    { kind: "practice", level: 4 },
    METHOD,
  ],
  sources: SOURCES,
  sourcesNote: NOTE,
}
