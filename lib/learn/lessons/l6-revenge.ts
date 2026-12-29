import type { Block, Lesson, Text } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi Revenge Trading per Bentuk" (Data Learn 101, Level 6). Test
// figures are the handout's, copied exactly. Each form's two charts are the
// handout's simulation rerun on real H1 prices (lib/learn/detect.ts
// revengeRuns): one revenge that happened to work and one that made the loss
// bigger. Form 4 (dropping to M15) has no chart here: the examples only use
// H1 data; its findings stay in the text. Left out: the 369-group equity
// chart, whose figures are in the table.

const HEAD = [tx("Bagian", "Part"), tx("Penjelasan", "Detail")]
function form(title: Text, line: Text, features: Text, test: Text, lesson: Text, ids: string[] | null): { title: Text; summary: Text; blocks: Block[] } {
  const blocks: Block[] = [
    { kind: "table", head: HEAD, rows: [[tx("Ciri-ciri", "Signs"), features], [tx("Hasil uji", "Test result"), test]] },
    ...(ids ? [{ kind: "example" as const, ids }] : []),
    { kind: "callout", tone: "note", title: tx("Pelajaran", "Lesson"), text: lesson },
  ]
  return { title, summary: line, blocks }
}

export const revengeTrading: Lesson = {
  slug: "revenge-trading",
  level: 6,
  minutes: 9,
  title: tx("Revenge trading: lima bentuknya", "Revenge trading: its five forms"),
  summary: tx(
    "Membuka transaksi karena baru saja rugi: siklusnya, lima bentuknya dengan contoh di chart nyata, hasil ujinya, dan aturan pemutusnya.",
    "Trading because you've just lost: the cycle, its five forms with examples on real charts, the test results, and the rules that break it.",
  ),
  material: ["Materi Revenge Trading per Bentuk"],
  blocks: [
    {
      kind: "p",
      text: tx(
        "Revenge trading adalah membuka transaksi karena baru saja rugi, bukan karena ada alasan masuk yang sesuai rencana. Tujuannya mengembalikan uang secepat mungkin. Cara mengujinya: \"Kalau transaksi sebelumnya tidak rugi, apakah aku tetap akan masuk di sini dengan lot yang sama?\" Jika jawabannya tidak, itu revenge trading, walaupun hasilnya untung.",
        "Revenge trading is opening a trade because you've just lost, not because there's an entry reason that fits your plan. The aim is to win the money back as fast as possible. The test: \"If my last trade hadn't lost, would I still enter here with the same lot?\" If the answer is no, it's revenge trading, even if it wins.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Kerugian terakhir tidak menaikkan peluang transaksi berikutnya. Dalam uji 20.076 kejadian, peluang menang setelah rugi tetap sekitar 46%.", "The last loss doesn't raise the next trade's odds. In a test of 20,076 cases, the win rate after a loss stayed around 46%."),
        tx("Balas dendam terasa masuk akal karena sering berhasil. Menggandakan lot sampai tiga kali mengembalikan kerugian di 85% kejadian.", "Revenge feels sensible because it often works. Doubling the lot up to three times won the loss back in 85% of cases."),
        tx("Masalahnya ada di 15% sisanya: rugi 1R berubah menjadi rugi 15R.", "The problem is the other 15%: a 1R loss turns into a 15R loss."),
        tx("Yang paling ampuh adalah aturan yang dibuat sebelum rugi, bukan niat menahan diri setelahnya.", "What works best is rules made before the loss, not the intention to hold back after it."),
      ],
    },
    { kind: "related", slugs: ["keputusan-impulsif", "disiplin"] },
    {
      kind: "steps",
      title: tx("Siklusnya", "The cycle"),
      items: [
        tx("Rugi: stop loss kena, sering kali padahal analisisnya terasa benar.", "A loss: the stop is hit, often when the analysis felt right."),
        tx("Emosi naik: marah, malu, atau merasa pasar \"berutang\".", "Emotions rise: anger, shame, or feeling the market \"owes\" you."),
        tx("Masuk lagi: hitungan menit, tanpa memeriksa rencana.", "Back in: within minutes, without checking the plan."),
        tx("Risiko membesar: lot naik, stop loss digeser, atau pindah timeframe.", "Risk grows: a bigger lot, a moved stop, or a switch of timeframe."),
        tx("Rugi lebih besar: kembali ke tahap 2, dengan saldo lebih kecil.", "A bigger loss: back to step 2, with a smaller balance."),
      ],
    },
    {
      kind: "table",
      head: [tx("Penyebab", "Cause"), tx("Penjelasan", "Explanation")],
      rows: [
        [tx("Takut rugi (loss aversion)", "Loss aversion"), tx("Rugi terasa kira-kira dua kali lebih berat daripada untung dengan jumlah yang sama", "A loss feels about twice as heavy as a gain of the same size")],
        [tx("Ingin balik modal", "Wanting to get even"), tx("Pilihan berisiko jadi menarik jika bisa menghapus kerugian sekaligus", "Risky choices appeal if they could wipe out the loss in one go")],
        [tx("Ego", "Ego"), tx("Ingin membuktikan analisisnya benar dan pasar yang salah", "Wanting to prove the analysis right and the market wrong")],
        [tx("Target harian", "A daily target"), tx("Hari yang merah terasa seperti keadaan darurat", "A red day feels like an emergency")],
        [tx("Lelah", "Tiredness"), tx("Terlalu lama di depan layar membuat keputusan lebih terburu-buru", "Too long at the screen makes decisions hastier")],
      ],
    },
    {
      kind: "points",
      title: tx("Apa kata penelitian?", "What does research say?"),
      items: [
        tx("Mendukung: penelitian terhadap 426 trader profesional di Chicago menemukan bahwa trader yang rugi di pagi hari sekitar 16% lebih mungkin mengambil risiko di atas rata-rata pada sore harinya [1][2].", "For: a study of 426 professional traders in Chicago found those who lost in the morning were about 16% more likely to take above-average risk that afternoon [1][2]."),
        tx("Berlawanan: penelitian pada trader forex ritel menemukan mereka justru memperbesar transaksi setelah untung, dan mengurangi setelah rugi [3].", "Against: research on retail forex traders found they actually traded bigger after wins and smaller after losses [3]."),
        tx("Penjelasan yang mungkin: percobaan lain menemukan orang mengambil risiko lebih besar saat ruginya masih mengambang, tetapi lebih hati-hati setelah rugi itu ditutup [4].", "A possible explanation: another experiment found people take more risk while a loss is still open, but are more careful once it's closed [4]."),
      ],
    },
    {
      kind: "p",
      text: tx(
        "Jadi tidak semua orang melakukan revenge trading, dan besarnya berbeda-beda. Pelajaran praktisnya: posisi rugi yang dibiarkan terbuka bisa sama berbahayanya dengan posisi baru, dan terlalu percaya diri setelah untung juga perlu diwaspadai. Beberapa artikel menyebut bagian otak tertentu (amigdala) \"mengambil alih\" setelah rugi. Artikel yang dibaca untuk materi ini tidak mencantumkan penelitiannya, jadi anggap itu sebagai gambaran saja.",
        "So not everyone revenge-trades, and by different amounts. The practical lesson: a losing position left open can be as dangerous as a new one, and overconfidence after a win needs watching too. Some articles say a part of the brain (the amygdala) \"takes over\" after a loss. The articles read for this material cite no research for that, so take it as a picture only.",
      ),
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Cara membaca halaman bentuk", "How to read a form page"),
      text: tx(
        "Setiap bentuk punya dua contoh di chart nyata: satu yang kebetulan berhasil dan satu yang memperbesar kerugian. R adalah uang yang kamu risikokan dalam satu transaksi normal: jika risikomu Rp100.000, rugi 1R = Rp100.000 dan rugi 15R = Rp1.500.000. Segitiga biru-abu menandai masuk buy (ke atas) atau sell (ke bawah), silang merah ditutup rugi, lingkaran hijau ditutup untung atau impas, dan angka adalah urutan transaksi (nomor 1 adalah transaksi awal). Semua contoh adalah simulasi pada harga yang benar-benar terjadi, bukan transaksi orang sungguhan. Jam di chart memakai WIB.",
        "Each form has two examples on real charts: one revenge that happened to work and one that made the loss bigger. R is the money you risk on a normal trade: at Rp100,000 risk, a 1R loss is Rp100,000 and a 15R loss Rp1,500,000. A blue-grey triangle marks a buy (up) or sell (down) entry, a red cross a loss, a green circle a win or break-even, and the number is the trade's order (1 is the first trade). Every example is a simulation on prices that really happened, not a real person's trades. Chart times are in WIB.",
      ),
    },
    {
      kind: "points",
      title: tx("Bagaimana ujinya dilakukan?", "How was it tested?"),
      items: [
        tx("Transaksi awal: masuk saat harga menembus titik tertinggi atau terendah 20 candle H1. Jarak stop loss 1,5 kali ATR 14, target sama jauhnya (1:1).", "The first trade: enter when price breaks the 20-candle H1 high or low. Stop 1.5 times ATR 14, target as far (1:1)."),
        tx("Data: 9 pair, akhir 2010 sampai Desember 2026, termasuk biaya spread.", "Data: 9 pairs, late 2010 to December 2026, spread included."),
        tx("Dari 37.399 transaksi awal, 20.082 rugi. Dari situ dibandingkan apa yang terjadi jika tradernya balas dendam.", "Of 37,399 first trades, 20,082 lost. From there, what happens if the trader takes revenge is compared."),
        tx("Transaksi awalnya sengaja sederhana dan memang tidak menguntungkan (menang 46%, rata-rata −0,07R). Yang diuji adalah perilaku setelah rugi, bukan cara masuknya.", "The first trades are deliberately simple and don't pay (46% wins, −0.07R on average). What's tested is the behaviour after a loss, not the entry method."),
      ],
    },
    {
      kind: "accordion",
      items: [
        form(
          tx("Bentuk 1: Langsung masuk lagi", "Form 1: Straight back in"),
          tx("Stop loss kena, lalu kamu masuk lagi ke arah yang sama dalam hitungan menit. Alasannya biasanya \"pasti sebentar lagi berbalik\".", "The stop is hit, then you go back in the same way within minutes. The reason is usually \"it's bound to turn soon\"."),
          tx("Jeda sangat pendek, tidak ada sinyal baru", "A very short pause, no new signal"),
          tx("Menang 46,9% jika langsung masuk lagi, 46,4% jika menunggu sinyal berikutnya. Praktis sama", "46.9% wins going straight back in, 46.4% waiting for the next signal. Practically the same"),
          tx("Tunggu sampai ada alasan baru. Menunggu memang tidak menaikkan peluang menang, tetapi memutus rantai kerugian yang terus memanjang.", "Wait for a new reason. Waiting doesn't raise the win rate, but it breaks a chain of losses that keeps growing."),
          ["rv-reenter-a", "rv-reenter-b"],
        ),
        form(
          tx("Bentuk 2: Membesarkan lot", "Form 2: A bigger lot"),
          tx("Lot dikali dua supaya satu kemenangan bisa menutup semua kerugian. Ini mirip cara berjudi yang disebut martingale.", "The lot is doubled so one win covers all the losses. It's like the gambling method called martingale."),
          tx("Lot naik setelah rugi: 2, 4, lalu 8 kali lipat", "The lot rises after losses: 2, 4, then 8 times"),
          tx("84,6% kembali untung 1R, tetapi 15,4% berakhir rugi 15R. Rata-ratanya −1,46R, lebih buruk daripada berhenti di −1R", "84.6% got back to +1R, but 15.4% ended at −15R. The average is −1.46R, worse than stopping at −1R"),
          tx("Dengan risiko 2% per transaksi, rugi 15R berarti sekitar 30% saldo hilang dalam tiga hari. Lot dihitung dari jarak stop loss, bukan dari kerugian sebelumnya.", "At 2% risk per trade, a 15R loss means about 30% of the balance gone in three days. Size the lot from the stop distance, not from the last loss."),
          ["rv-double-a", "rv-double-b"],
        ),
        form(
          tx("Bentuk 3: Membalik arah", "Form 3: Turning round"),
          tx("Setelah buy kena stop loss, kamu langsung sell karena merasa \"ternyata arahnya turun\". Padahal stop loss kena belum tentu berarti tren berbalik.", "After a buy is stopped out, you sell straight away because \"it's going down after all\". But a stopped-out trade doesn't mean the trend has turned."),
          tx("Pindah dari buy ke sell (atau sebaliknya) tanpa analisis baru", "Switching from buy to sell (or back) with no new analysis"),
          tx("Menang 45,7%, sedikit di bawah masuk lagi ke arah yang sama (46,9%)", "45.7% wins, slightly below going back in the same way (46.9%)"),
          tx("Harga yang bolak-balik menghukum dua arah sekaligus. Jika kamu sudah salah dua arah, kemungkinan pasar sedang tidak punya arah.", "Price that whipsaws punishes both directions at once. If you've been wrong both ways, the market probably has no direction right now."),
          ["rv-reverse-a", "rv-reverse-b"],
        ),
        form(
          tx("Bentuk 4: Pindah ke timeframe kecil", "Form 4: Dropping to a small timeframe"),
          tx("Kamu turun dari H1 ke M15 atau M1 supaya kesempatan muncul lebih cepat.", "You drop from H1 to M15 or M1 so chances come faster."),
          tx("Memakai timeframe yang tidak ada di rencana, transaksi jadi lebih sering", "Using a timeframe that isn't in the plan; trading more often"),
          tx("Cara masuk yang sama di M15: transaksi 3,1 kali lebih banyak dan rata-rata −0,15R, sedangkan H1 −0,11R. Total kerugiannya sekitar 4,5 kali lipat", "The same entry on M15: 3.1 times as many trades and −0.15R on average, against −0.11R on H1. About 4.5 times the total loss"),
          tx("Di timeframe kecil, jarak stop loss lebih pendek tetapi spread-nya tetap. Bagian yang dimakan spread naik dari sekitar 5% menjadi 8% dari risikomu (nilai tengah, sejak Desember 2022).", "On a small timeframe the stop is shorter but the spread stays the same. The spread's share rises from about 5% to 8% of your risk (median, since December 2022)."),
          null,
        ),
        form(
          tx("Bentuk 5: Melepas stop loss", "Form 5: Taking the stop off"),
          tx("Harga mendekati atau menyentuh stop loss, lalu kamu menghapus atau menggesernya. Ini bentuk balas dendam yang pelan: kamu menolak mengakui rugi.", "Price nears or touches the stop, and you delete or move it. It's a slow kind of revenge: refusing to admit the loss."),
          tx("Stop loss digeser menjauh, atau \"nanti juga balik\"", "The stop is moved away, or \"it'll come back\""),
          tx("Dalam 5 hari, 84% kembali ke harga masuk. Sisanya rata-rata rugi 6,3R, dan 9% dari semua kejadian rugi lebih dari 5R", "Within 5 days, 84% came back to the entry. The rest lost 6.3R on average, and 9% of all cases lost more than 5R"),
          tx("Rata-rata hasilnya −1,03R, praktis sama dengan menerima stop loss. Bedanya, risikonya menjadi tidak terbatas. Banyak \"berhasil\" kecil dibayar oleh satu kerugian besar.", "The average is −1.03R, practically the same as taking the stop. The difference: the risk becomes unlimited. Many small \"wins\" are paid for by one big loss."),
          ["rv-nostop-a", "rv-nostop-b"],
        ),
      ],
    },
    {
      kind: "table",
      head: [tx("Setelah 100 transaksi", "After 100 trades"), tx("Lot tetap", "Fixed lot"), tx("Lot dikali dua", "Lot doubled")],
      rows: [
        [tx("Hasil tengah (median)", "Middle result (median)"), tx("−8%", "−8%"), tx("−16%", "−16%")],
        [tx("Penurunan saldo terdalam (median)", "Deepest drawdown (median)"), tx("13%", "13%"), tx("39%", "39%")],
        [tx("Hasil terburuk", "Worst result"), tx("−38%", "−38%"), tx("−83%", "−83%")],
        [tx("Hasil terbaik", "Best result"), tx("+22%", "+22%"), tx("+67%", "+67%")],
      ],
      note: tx(
        "Transaksi awal dibagi menjadi 369 kelompok berisi 100 transaksi, dengan risiko 1% per transaksi. Kelompok pertama memakai lot tetap. Kelompok kedua melipatgandakan lot setelah rugi, paling besar 8 kali. Melipatgandakan lot memang lebih sering berakhir untung (35% dibanding 24%). Inilah jebakannya: caranya terlihat lebih baik sampai satu rangkaian rugi menghapus sebagian besar saldo.",
        "The first trades were split into 369 groups of 100, at 1% risk per trade. One version used a fixed lot. The other doubled the lot after losses, at most 8 times. Doubling ended in profit more often (35% against 24%). That's the trap: it looks better until one losing run wipes out most of the balance.",
      ),
    },
    {
      kind: "table",
      head: [tx("Saldo turun", "Balance falls"), tx("Untung yang dibutuhkan", "Gain needed"), tx("Contoh saldo Rp10 juta", "On a Rp10 million balance")],
      rows: [
        [tx("10%", "10%"), tx("11%", "11%"), tx("Rp9 juta kembali ke Rp10 juta", "Rp9 million back to Rp10 million")],
        [tx("20%", "20%"), tx("25%", "25%"), tx("Rp8 juta kembali ke Rp10 juta", "Rp8 million back to Rp10 million")],
        [tx("30%", "30%"), tx("43%", "43%"), tx("Rp7 juta kembali ke Rp10 juta", "Rp7 million back to Rp10 million")],
        [tx("50%", "50%"), tx("100%", "100%"), tx("Rp5 juta kembali ke Rp10 juta", "Rp5 million back to Rp10 million")],
      ],
      note: tx("Makin dalam ruginya, makin berat pulihnya.", "The deeper the loss, the harder the recovery."),
    },
    {
      kind: "table",
      head: [tx("", ""), tx("Masuk lagi yang wajar", "A fair re-entry"), tx("Balas dendam", "Revenge")],
      rows: [
        [tx("Pemicunya", "Trigger"), tx("Sinyal baru setelah candle ditutup", "A new signal after a candle closes"), tx("Stop loss yang baru kena", "A stop just hit")],
        [tx("Stop loss", "Stop loss"), tx("Ditentukan sebelum masuk", "Set before entering"), tx("Tidak jelas atau digeser", "Unclear or moved")],
        [tx("Lot", "Lot"), tx("Sama seperti biasa", "The usual"), tx("Lebih besar", "Bigger")],
        [tx("Timeframe", "Timeframe"), tx("Sesuai rencana", "As planned"), tx("Turun ke yang lebih kecil", "Dropped to a smaller one")],
        [tx("Perasaan", "Feeling"), tx("Siap jika rugi lagi", "Ready to lose again"), tx("Harus menang kali ini", "Must win this time")],
      ],
      note: tx("Masuk lagi setelah rugi tidak selalu salah. Bedanya ada di alasannya.", "Re-entering after a loss isn't always wrong. The difference is the reason."),
    },
    {
      kind: "table",
      head: [tx("Aturan", "Rule"), tx("Contoh", "Example"), tx("Gunanya", "Purpose")],
      rows: [
        [tx("Batas rugi harian", "Daily loss limit"), tx("2R sampai 3R, atau 2–3% saldo", "2R to 3R, or 2–3% of balance"), tx("Satu hari buruk tetap kecil", "A bad day stays small")],
        [tx("Batas rugi beruntun", "Losing-streak limit"), tx("Berhenti setelah 2 atau 3 kali rugi", "Stop after 2 or 3 losses"), tx("Memutus rantai", "Breaks the chain")],
        [tx("Jeda wajib", "Required pause"), tx("15–30 menit setelah rugi", "15–30 minutes after a loss"), tx("Emosi turun dulu", "Lets emotions settle")],
        [tx("Lot tidak boleh naik", "No bigger lot"), tx("Tetap atau dikecilkan setelah rugi", "The same or smaller after a loss"), tx("Mencegah rugi 15R", "Prevents a 15R loss")],
        [tx("Alasan tertulis", "A written reason"), tx("Sinyal, stop loss, dan target", "Signal, stop and target"), tx("Tanpa alasan, tidak masuk", "No reason, no trade")],
        [tx("Stop loss tidak digeser menjauh", "The stop never moves away"), tx("Berlaku untuk semua posisi", "For every position"), tx("Rugi tetap 1R", "The loss stays 1R")],
      ],
      note: tx(
        "Aturan pemutus: tulis aturan ini saat tenang, sebelum sesi dimulai. Angkanya contoh dari sumber yang dibaca untuk materi ini, dan boleh kamu sesuaikan. Aturan ini tidak membuat strategi yang rugi menjadi untung. Gunanya menjaga saldo supaya kamu masih punya kesempatan belajar.",
        "Circuit-breaker rules: write them when you're calm, before the session starts. The numbers are examples from the sources read for this material, and you can adjust them. These rules won't turn a losing strategy into a winning one. They protect your balance so you still have the chance to learn.",
      ),
    },
    {
      kind: "steps",
      title: tx("Kalau sudah terlanjur", "If it's already happened"),
      items: [
        tx("Berhenti untuk hari ini. Tutup platformnya, bukan hanya chart-nya.", "Stop for today. Close the platform, not just the chart."),
        tx("Cek posisi yang masih terbuka. Pastikan stop loss terpasang sesuai rencana awal.", "Check any open positions. Make sure the stop is set as first planned."),
        tx("Menjauh dari layar. Jalan kaki, minum, atau kerjakan hal lain.", "Get away from the screen. Walk, drink something, do something else."),
        tx("Catat setelah tenang: apa pemicunya, dan aturan mana yang pertama kali dilanggar?", "Note it once calm: what triggered it, and which rule broke first?"),
        tx("Perbaiki satu aturan saja, lalu mulai lagi dengan lot normal atau lebih kecil.", "Fix just one rule, then start again with a normal or smaller lot."),
      ],
    },
    {
      kind: "callout",
      tone: "warning",
      title: tx("Bukan lagi soal strategi", "No longer about strategy"),
      text: tx(
        "Kalau kamu sulit berhenti padahal uang kebutuhan sudah terpakai, atau mulai berutang untuk trading, itu bukan lagi soal strategi. Bicarakan dengan orang yang kamu percaya atau psikolog.",
        "If you find it hard to stop even though money for necessities is gone, or you've started borrowing to trade, it's no longer about strategy. Talk to someone you trust or a psychologist.",
      ),
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx("Buy EURUSD-mu baru kena stop loss. Lima menit kemudian kamu ingin buy lagi dengan lot dua kali lipat \"supaya balik modal\". Apa yang terjadi di sini?", "Your EURUSD buy was just stopped out. Five minutes later you want to buy again with double the lot \"to get it back\". What's going on?"),
          options: [tx("Masuk lagi yang wajar", "A fair re-entry"), tx("Revenge trading: tidak ada sinyal baru, dan lot naik karena rugi", "Revenge trading: no new signal, and the lot rose because of the loss")],
          answer: 1,
          explain: tx(
            "Tanyakan: kalau transaksi sebelumnya tidak rugi, apakah kamu tetap masuk di sini dengan lot ini? Menggandakan lot memang sering berhasil, tetapi 15,4% berakhir rugi 15R dan rata-ratanya −1,46R.",
            "Ask: if the last trade hadn't lost, would you enter here with this lot? Doubling often works, but 15.4% ended at −15R and the average is −1.46R.",
          ),
        },
        {
          scenario: tx("Harga hampir menyentuh stop loss sell-mu. Kamu yakin akan berbalik dan ingin menghapus stop loss. Apa kata uji?", "Price is nearly at your sell's stop. You're sure it'll turn and want to delete the stop. What does the test say?"),
          options: [tx("84% kembali ke harga masuk, jadi aman", "84% came back to the entry, so it's safe"), tx("Rata-ratanya −1,03R, sama dengan menerima stop loss, tetapi risikonya jadi tidak terbatas", "The average is −1.03R, the same as taking the stop, but the risk becomes unlimited")],
          answer: 1,
          explain: tx("Banyak \"berhasil\" kecil dibayar oleh satu kerugian besar: sisanya rata-rata rugi 6,3R, dan 9% dari semua kejadian rugi lebih dari 5R.", "Many small \"wins\" are paid for by one big loss: the rest lost 6.3R on average, and 9% of all cases lost more than 5R."),
        },
        {
          scenario: tx("Kamu sudah rugi 2 kali berturut-turut, sesuai batas rugi beruntun yang kamu tulis pagi tadi. Muncul setup yang terlihat bagus. Apa yang dilakukan?", "You've lost twice in a row, your written losing-streak limit from this morning. A good-looking setup appears. What do you do?"),
          options: [tx("Ambil, setup-nya bagus", "Take it, the setup looks good"), tx("Berhenti hari ini sesuai aturan yang ditulis saat tenang", "Stop for today, as the rule you wrote while calm says")],
          answer: 1,
          explain: tx("Yang paling ampuh adalah aturan yang dibuat sebelum rugi, bukan niat menahan diri setelahnya. Setup lain akan datang besok.", "What works best is rules made before the loss, not the intention to hold back after it. Other setups will come tomorrow."),
        },
      ],
    },
    {
      kind: "steps",
      title: tx("Latihan dengan Akun Demo TRY-REX", "Practice in the TRY-REX Demo Account"),
      items: [
        tx("Tulis batas rugi harian dan batas rugi beruntun sebelum membuka chart.", "Write your daily loss limit and losing-streak limit before opening the chart."),
        tx("Setiap kali rugi, catat jam, perasaan (1–10), dan keinginan untuk masuk lagi.", "After every loss, note the time, your feeling (1–10), and the urge to go back in."),
        tx("Beri tanda \"balas dendam\" pada transaksi yang melanggar aturan, termasuk yang untung.", "Tag trades that broke the rules as \"revenge\", winners included."),
        tx("Setelah 20 transaksi, bandingkan rata-rata R transaksi bertanda dan yang tidak.", "After 20 trades, compare the average R of tagged and untagged trades."),
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum masuk lagi", "Checklist before going back in"),
      items: [
        tx("Ada sinyal baru yang sesuai rencana", "There's a new signal that fits the plan"),
        tx("Jeda setelah rugi sudah lewat", "The pause after the loss has passed"),
        tx("Lot sama atau lebih kecil dari biasanya", "The lot is the same or smaller than usual"),
        tx("Stop loss dan target sudah ditulis", "The stop and target are written down"),
        tx("Batas rugi harian belum tercapai", "The daily loss limit hasn't been hit"),
        tx("Saya tetap akan masuk walau transaksi sebelumnya untung", "I'd still enter even if the last trade had won"),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Sumber dan metode", "Sources and method"),
      text: tx(
        "Data harga: candle H1 TRY-REX dari akhir 2010 dan candle M15 sejak Desember 2022, keduanya sampai Desember 2026. Spread memakai nilai tengah tiap pair, tanpa slippage dan swap. Batasannya: simulasi ini memakai satu cara masuk yang sederhana; strategi lain bisa memberi angka berbeda. \"Langsung masuk lagi\" berarti pada candle H1 berikutnya, jadi masuk dalam hitungan menit tidak diuji. Jika stop loss dan target tersentuh di candle yang sama, dihitung rugi. Contoh chart sengaja dipilih yang jelas. Klaim yang tidak dipakai: TradeZella menulis revenge trading hanya menang 25–35% dan menyebabkan 60–80% penurunan saldo, tetapi tidak mencantumkan sumbernya.",
        "Prices: TRY-REX H1 candles from late 2010 and M15 candles from December 2022, both to December 2026. The spread is each pair's median, with no slippage or swap. Limits: the simulation uses one simple entry method; other strategies can give different figures. \"Straight back in\" means on the next H1 candle, so entering within minutes wasn't tested. If stop and target were touched in the same candle, it counts as a loss. The example charts were picked to be clear. A claim not used: TradeZella writes that revenge trading wins only 25–35% and causes 60–80% drawdowns, but cites no source.",
      ),
    },
  ],
  sources: [
    { title: "Do Behavioral Biases Affect Prices? (Journal of Finance 2005)", publisher: "Coval dan Shumway", url: "https://scholarsarchive.byu.edu/facpub/9284" },
    { title: "Ringkasan penelitian Coval dan Shumway (426 trader, tahun 1998)", publisher: "CFA Institute", url: "https://rpc.cfainstitute.org/research/cfa-digest/2005/11/do-behavioral-biases-affect-prices-digest-summary" },
    { title: "NBER Working Paper 22146 (trader forex ritel)", publisher: "Ben-David, Birru, dan Prokopenya", url: "https://www.nber.org/papers/w22146.pdf" },
    { title: "The Realization Effect (2016), dibahas dan diulang di Experimental Economics", publisher: "Imas", url: "https://link.springer.com/article/10.1007/s10683-020-09663-x" },
    { title: "Revenge Trading and What the Second Trade Actually Costs", publisher: "Tradeify", url: "https://tradeify.co/education/revenge-trading" },
    { title: "Revenge Trading: Apa Itu dan Cara Menghentikannya", publisher: "LiquidityScan", url: "https://liquidityscan.io/id/blog/revenge-trading-apa-itu-dan-cara-menghentikannya" },
    { title: "Revenge Trading and Emotional Tilt", publisher: "TrendSpider", url: "https://trendspider.com/learning-center/revenge-trading-emotional-tilt/" },
    { title: "Revenge Trading Adalah", publisher: "Pintu", url: "https://www.pintu.co.id/blog/revenge-trading-adalah" },
  ],
  sourcesNote: tx(
    "Pembanding: HSB, Reku, Maxco, ForexBrokerListing, FXStreet, TradeZella, Plancana, dan BetterTrader.",
    "Also compared: HSB, Reku, Maxco, ForexBrokerListing, FXStreet, TradeZella, Plancana and BetterTrader.",
  ),
}
