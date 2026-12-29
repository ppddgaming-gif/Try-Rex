import type { Lesson } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi Jenis Order" (Data Learn 101, Level 1). Selected and trimmed
// for beginners, meaning unchanged; [n] points at the handout's source list,
// kept in its order. "Akun Latihan" is called Akun Demo on screen.

export const orderTypes: Lesson = {
  slug: "jenis-order",
  level: 1,
  minutes: 7,
  title: tx("Jenis-jenis order", "Order types"),
  summary: tx(
    "Market order, pending order, stop loss, take profit dan trailing stop: kapan dipakai dan apa yang bisa meleset.",
    "Market orders, pending orders, stop loss, take profit and trailing stops: when to use each and what can slip.",
  ),
  material: ["Materi Jenis Order"],
  blocks: [
    {
      kind: "p",
      text: tx(
        "Order adalah instruksi ke broker untuk membuka atau menutup posisi. Semua angka contoh adalah ilustrasi, dan spread diabaikan kecuali disebutkan. Angka dalam kurung siku merujuk ke daftar sumber di bawah.",
        "An order is an instruction to the broker to open or close a position. Every number in the examples is an illustration, and the spread is ignored unless stated. Numbers in square brackets point to the source list below.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Market order masuk sekarang juga. Pending order menunggu harga mencapai level yang kamu tentukan.", "A market order goes in right now. A pending order waits for price to reach the level you set."),
        tx("Limit berarti menunggu harga yang lebih baik. Stop berarti menunggu harga menembus level.", "Limit means waiting for a better price. Stop means waiting for price to break through a level."),
        tx("Stop loss membatasi rugi, take profit mengambil untung. Keduanya menempel pada posisi.", "Stop loss limits the loss, take profit banks the gain. Both are attached to the position."),
        tx("Buy dieksekusi di harga ask, sell di harga bid [1].", "A buy is filled at the ask, a sell at the bid [1]."),
        tx("Stop loss sangat penting, tetapi tidak menjamin harga keluar yang persis sama [3][4].", "A stop loss matters a great deal, but it doesn't guarantee the exact exit price [3][4]."),
      ],
    },
    { kind: "heading", text: tx("Dasar: bid dan ask", "The basics: bid and ask") },
    {
      kind: "p",
      text: tx(
        "Di platform selalu ada dua harga. Contoh: EURUSD dengan bid 1,1000 dan ask 1,1001. Selisihnya, 1 pip, adalah spread.",
        "A platform always shows two prices. For example, EURUSD with a bid of 1.1000 and an ask of 1.1001. The difference, 1 pip, is the spread.",
      ),
    },
    {
      kind: "table",
      head: [tx("Posisi", "Position"), tx("Dibuka di", "Opened at"), tx("Ditutup di", "Closed at")],
      rows: [
        [tx("Buy", "Buy"), tx("Ask (1,1001)", "Ask (1.1001)"), tx("Bid", "Bid")],
        [tx("Sell", "Sell"), tx("Bid (1,1000)", "Bid (1.1000)"), tx("Ask", "Ask")],
      ],
      note: tx(
        "Karena itu, posisi baru langsung minus sebesar spread. Chart MetaTrader digambar dari harga bid, dan garis ask perlu diaktifkan sendiri di pengaturan [5].",
        "That's why a new position starts down by the spread. MetaTrader charts are drawn from the bid, and the ask line has to be switched on in the settings [5].",
      ),
    },
    { kind: "related", slugs: ["bid-ask-spread"] },
    { kind: "heading", text: tx("Market order", "Market order") },
    {
      kind: "p",
      text: tx(
        "Membeli atau menjual langsung di harga yang tersedia. Dipakai saat masuk sekarang lebih penting daripada harga yang persis.",
        "Buying or selling straight away at the price available. Used when getting in now matters more than the exact price.",
      ),
    },
    {
      kind: "points",
      items: [
        tx("Kelebihan: cepat dan sederhana.", "Upside: fast and simple."),
        tx(
          "Risiko: slippage, yaitu harga eksekusi berbeda dari harga di layar. Paling sering terjadi saat berita besar atau pasar sepi [6].",
          "Risk: slippage, when the fill price differs from the price on screen. It happens most around big news or in a thin market [6].",
        ),
      ],
    },
    { kind: "heading", text: tx("Pending order", "Pending orders") },
    { kind: "p", text: tx("Pending order dipasang sekarang untuk dieksekusi nanti. Ada empat jenis utama:", "A pending order is placed now to be filled later. There are four main kinds:") },
    { kind: "diagram", name: "pending-orders" },
    {
      kind: "table",
      head: [tx("Order", "Order"), tx("Letak level", "Where the level is"), tx("Contoh level", "Example level"), tx("Dipakai saat", "Used when")],
      rows: [
        [tx("Buy Limit", "Buy Limit"), tx("Di bawah harga", "Below price"), tx("1,0970", "1.0970"), tx("Menunggu harga turun ke support lalu memantul", "Waiting for price to drop to support and bounce")],
        [tx("Sell Limit", "Sell Limit"), tx("Di atas harga", "Above price"), tx("1,1030", "1.1030"), tx("Menunggu harga naik ke resistance lalu berbalik", "Waiting for price to rise to resistance and turn")],
        [tx("Buy Stop", "Buy Stop"), tx("Di atas harga", "Above price"), tx("1,1030", "1.1030"), tx("Menunggu harga menembus resistance", "Waiting for price to break resistance")],
        [tx("Sell Stop", "Sell Stop"), tx("Di bawah harga", "Below price"), tx("1,0970", "1.0970"), tx("Menunggu harga menembus support", "Waiting for price to break support")],
      ],
      note: tx(
        "Cara mengingat: limit berlawanan dengan arah datangnya harga, stop mengikuti arahnya. Buy Limit membeli saat harga turun. Buy Stop membeli saat harga naik.",
        "To remember it: a limit goes against the direction price comes from, a stop goes with it. A Buy Limit buys as price falls. A Buy Stop buys as price rises.",
      ),
    },
    { kind: "heading", text: tx("Apa yang dijamin, apa yang tidak", "What is guaranteed and what isn't") },
    {
      kind: "table",
      head: [tx("Order", "Order"), tx("Harga", "Price"), tx("Terisi atau tidak", "Filled or not")],
      rows: [
        [tx("Market", "Market"), tx("Tidak dijamin", "Not guaranteed"), tx("Biasanya terisi, tetapi bisa sebagian atau ditolak [2]", "Usually filled, but can be partly filled or rejected [2]")],
        [tx("Limit", "Limit"), tx("Di harga itu atau lebih baik", "At that price or better"), tx("Tidak dijamin. Bisa tidak pernah terisi [2]", "Not guaranteed. It may never fill [2]")],
        [tx("Stop", "Stop"), tx("Tidak dijamin, bisa lebih buruk dari level [2]", "Not guaranteed, can be worse than the level [2]"), tx("Umumnya terisi setelah level tersentuh", "Usually fills once the level is touched")],
      ],
    },
    { kind: "heading", text: tx("Stop limit: gabungan keduanya", "Stop limit: the two combined") },
    {
      kind: "p",
      text: tx(
        "Tersedia di MT5, tidak di MT4 [7]. Saat harga menyentuh level stop, platform memasang limit order di level kedua [8]. Contoh Buy Stop Limit: stop 1,1030 dan limit 1,1025. Setelah harga menembus 1,1030, order beli menunggu di 1,1025. Jika harga terus naik tanpa kembali, order tidak terisi.",
        "Available in MT5, not in MT4 [7]. When price touches the stop level, the platform places a limit order at a second level [8]. A Buy Stop Limit example: stop 1.1030 and limit 1.1025. Once price breaks 1.1030, the buy order waits at 1.1025. If price keeps rising without coming back, the order doesn't fill.",
      ),
    },
    {
      kind: "callout",
      tone: "warning",
      title: tx("Bukan pengganti stop loss", "Not a stop loss replacement"),
      text: tx(
        "Kegunaannya menghindari harga masuk yang buruk. Jangan pakai stop limit sebagai pengganti stop loss, karena bisa tidak terisi saat paling dibutuhkan [6].",
        "Its use is avoiding a bad entry price. Don't use a stop limit in place of a stop loss, because it may not fill exactly when you need it most [6].",
      ),
    },
    { kind: "heading", text: tx("Order untuk keluar dari posisi", "Orders that close a position") },
    {
      kind: "p",
      text: tx(
        "Stop loss (SL) menutup posisi otomatis saat harga bergerak melawanmu. Pada posisi buy, SL di bawah harga. Pada posisi sell, SL di atas harga. Saat tersentuh, SL menjadi market order [5], jadi harganya bisa meleset. Contoh: buy 0,1 lot di 1,1000 dengan SL 1,0970.",
        "A stop loss (SL) closes the position automatically when price moves against you. On a buy, the SL sits below price. On a sell, above. When it's touched, the SL becomes a market order [5], so the price can slip. Example: buy 0.1 lot at 1.1000 with an SL at 1.0970.",
      ),
    },
    {
      kind: "table",
      head: [tx("Kondisi", "Situation"), tx("Tertutup di", "Closed at"), tx("Rugi", "Loss"), tx("Dalam uang", "In money")],
      rows: [
        [tx("Pasar normal", "Normal market"), tx("1,0970", "1.0970"), tx("30 pip", "30 pips"), tx("US$30", "US$30")],
        [tx("Harga melompat (gap) saat pasar buka Senin", "Price gaps at the Monday open"), tx("1,0945", "1.0945"), tx("55 pip", "55 pips"), tx("US$55", "US$55")],
      ],
      note: tx(
        "Ini bukan alasan untuk tidak memakai SL. Tanpa SL, kerugiannya tidak punya batas yang jelas.",
        "This is no reason to trade without an SL. Without one, the loss has no clear limit.",
      ),
    },
    {
      kind: "p",
      text: tx(
        "Take profit (TP) menutup posisi otomatis saat target tercapai. Contoh: buy di 1,1000, SL 1,0970, TP 1,1060. Risiko 30 pip untuk target 60 pip, jadi rasionya 1 : 2.",
        "A take profit (TP) closes the position automatically when the target is reached. Example: buy at 1.1000, SL 1.0970, TP 1.1060. A 30-pip risk for a 60-pip target, so the ratio is 1 : 2.",
      ),
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("SL dan TP memakai harga yang mana", "Which price SL and TP use"),
      text: tx(
        "Posisi buy dicek terhadap bid, posisi sell dicek terhadap ask [1]. Akibatnya, SL posisi sell bisa kena walaupun candle di chart belum menyentuhnya. Contoh: SL sell di 1,1030. Harga bid tertinggi hanya 1,1028, tetapi spread melebar menjadi 3 pip. Ask menjadi 1,1031, dan SL kena.",
        "A buy is checked against the bid, a sell against the ask [1]. So a sell's SL can be hit even though the candle on the chart never touched it. Example: a sell SL at 1.1030. The highest bid is only 1.1028, but the spread widens to 3 pips. The ask becomes 1.1031, and the SL is hit.",
      ),
    },
    { kind: "heading", text: tx("Trailing stop", "Trailing stop") },
    {
      kind: "p",
      text: tx(
        "SL yang mengikuti harga saat posisi untung, dan tidak pernah mundur. Contoh: buy di 1,1000 dengan jarak 30 pip.",
        "An SL that follows price while the position is in profit, and never moves back. Example: buy at 1.1000 with a 30-pip distance.",
      ),
    },
    {
      kind: "table",
      head: [tx("Harga tertinggi", "Highest price"), tx("SL berada di", "SL sits at"), tx("Hasil jika SL kena", "Result if the SL is hit")],
      rows: [
        [tx("1,1000", "1.1000"), tx("1,0970", "1.0970"), tx("Rugi 30 pip", "30-pip loss")],
        [tx("1,1030", "1.1030"), tx("1,1000", "1.1000"), tx("Impas", "Break-even")],
        [tx("1,1060", "1.1060"), tx("1,1030", "1.1030"), tx("Untung 30 pip", "30-pip profit")],
      ],
    },
    {
      kind: "points",
      items: [
        tx("Jarak yang terlalu sempit mudah kena gerakan normal. Sesuaikan dengan volatilitas pair.", "A distance that's too tight gets hit by normal moves. Match it to the pair's volatility."),
        tx(
          "Di MetaTrader, trailing stop berjalan di platform, bukan di server. Jika platform dimatikan, trailing berhenti. SL dan TP biasa tetap aktif karena tersimpan di server broker [9].",
          "In MetaTrader, a trailing stop runs in the platform, not on the server. If the platform is closed, the trailing stops. A plain SL and TP stay active because they're stored on the broker's server [9].",
        ),
      ],
    },
    { kind: "heading", text: tx("Order khusus", "Special orders") },
    {
      kind: "points",
      items: [
        tx(
          "OCO (one cancels the other): dua order yang saling membatalkan. MT4 dan MT5 tidak menyediakannya untuk dua pending order baru, jadi sisa order harus dihapus manual [7].",
          "OCO (one cancels the other): two orders that cancel each other. MT4 and MT5 don't offer it for two new pending orders, so the leftover order has to be deleted by hand [7].",
        ),
        tx(
          "Guaranteed stop loss: broker menjamin harga keluar persis di level stop, biasanya dengan biaya tambahan. Hanya sebagian broker yang menawarkannya [10].",
          "Guaranteed stop loss: the broker guarantees an exit exactly at the stop level, usually for an extra fee. Only some brokers offer it [10].",
        ),
      ],
    },
    { kind: "heading", text: tx("Masa berlaku pending order", "How long a pending order lasts") },
    {
      kind: "table",
      head: [tx("Pilihan di MT5", "Option in MT5"), tx("Arti [9]", "Meaning [9]")],
      rows: [
        [tx("GTC (Good Till Canceled)", "GTC (Good Till Canceled)"), tx("Aktif sampai terisi atau kamu hapus", "Active until filled or deleted by you")],
        [tx("Today", "Today"), tx("Hanya berlaku pada hari trading itu", "Valid for that trading day only")],
        [tx("Specified", "Specified"), tx("Aktif sampai tanggal yang kamu tentukan", "Active until a date you choose")],
      ],
      note: tx(
        "Pending order GTC yang terlupakan bisa terisi berhari-hari kemudian, saat alasan masuknya sudah tidak berlaku. Hapus order yang sudah tidak relevan.",
        "A forgotten GTC pending order can fill days later, when the reason for it no longer holds. Delete orders that are no longer relevant.",
      ),
    },
    { kind: "heading", text: tx("Memilih order yang tepat", "Choosing the right order") },
    {
      kind: "table",
      head: [tx("Situasi", "Situation"), tx("Order", "Order")],
      rows: [
        [tx("Setup sudah lengkap dan ingin masuk sekarang", "The setup is complete and you want in now"), tx("Market order", "Market order")],
        [tx("Uptrend, ingin beli saat harga turun ke support", "An uptrend, you want to buy as price drops to support"), tx("Buy Limit", "Buy Limit")],
        [tx("Harga mendekati resistance kuat, ingin jual di sana", "Price is near strong resistance and you want to sell there"), tx("Sell Limit", "Sell Limit")],
        [tx("Ingin beli hanya jika resistance tertembus", "You only want to buy if resistance breaks"), tx("Buy Stop", "Buy Stop")],
        [tx("Ingin jual hanya jika support tertembus", "You only want to sell if support breaks"), tx("Sell Stop", "Sell Stop")],
        [tx("Tidak bisa memantau layar", "You can't watch the screen"), tx("Pending order, lengkap dengan SL dan TP", "A pending order, with its SL and TP")],
        [tx("Belum ada setup yang jelas", "There's no clear setup yet"), tx("Tidak memasang order", "No order at all")],
      ],
    },
    { kind: "heading", text: tx("Kesalahan yang sering terjadi", "Common mistakes") },
    {
      kind: "table",
      head: [tx("Kesalahan", "Mistake"), tx("Yang sebaiknya dilakukan", "What to do instead")],
      rows: [
        [
          tx("Tertukar antara Buy Limit dan Buy Stop", "Mixing up Buy Limit and Buy Stop"),
          tx("Cek posisi level terhadap harga. Untuk Buy, di bawah harga berarti limit dan di atas berarti stop. Untuk Sell, kebalikannya.", "Check where the level is against price. For a Buy, below price means limit and above means stop. For a Sell, the reverse."),
        ],
        [tx("Masuk dulu, SL menyusul", "Getting in first, adding the SL later"), tx("Pasang SL dan TP bersamaan dengan order.", "Set the SL and TP together with the order.")],
        [
          tx("Menganggap harga menyentuh level berarti order terisi", "Assuming the order filled because price touched the level"),
          tx("Cek statusnya di platform. Buy memakai ask, bukan harga di chart.", "Check its status in the platform. A buy uses the ask, not the chart price."),
        ],
        [tx("Market order tepat saat berita besar", "A market order right at big news"), tx("Tunggu spread kembali normal, atau terima risiko slippage.", "Wait for the spread to normalise, or accept the slippage risk.")],
        [tx("Buy Stop dianggap pasti menangkap tren", "Treating a Buy Stop as sure to catch a trend"), tx("Breakout bisa palsu. SL tetap wajib.", "Breakouts can be false. The SL is still a must.")],
        [tx("Salah memasukkan ukuran lot", "Typing the wrong lot size"), tx("Baca ulang jumlah lot sebelum menekan tombol.", "Read the lot size again before pressing the button.")],
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Di Akun Demo TRY-REX", "In the TRY-REX Demo Account"),
      text: tx(
        "Saat ini Akun Demo memakai market order, Buy atau Sell, dengan SL dan TP yang wajib diisi. Hanya satu posisi yang bisa terbuka dalam satu waktu. Buy dibuka di ask dan sell di bid, sama seperti di broker. Pending order bisa kamu temui di bagian Asesmen.",
        "The Demo Account currently uses market orders, Buy or Sell, with a required SL and TP. Only one position can be open at a time. A buy opens at the ask and a sell at the bid, as at a broker. You'll meet pending orders in Asesmen.",
      ),
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx(
            "EURUSD di 1,1000 dan sedang uptrend. Kamu ingin membeli hanya jika harga turun dulu ke support di 1,0970 lalu memantul. Order apa yang kamu pasang?",
            "EURUSD is at 1.1000 in an uptrend. You only want to buy if price first drops to support at 1.0970 and bounces. Which order do you place?",
          ),
          options: [tx("Buy Stop di 1,0970", "Buy Stop at 1.0970"), tx("Buy Limit di 1,0970", "Buy Limit at 1.0970"), tx("Sell Stop di 1,0970", "Sell Stop at 1.0970"), tx("Market order sekarang", "A market order now")],
          answer: 1,
          explain: tx(
            "Level beli di bawah harga berarti limit. Buy Limit menunggu harga turun ke level itu. Buy Stop dipasang di atas harga, untuk membeli saat harga menembus naik.",
            "A buy level below price means a limit. A Buy Limit waits for price to drop to that level. A Buy Stop sits above price, to buy as price breaks upward.",
          ),
        },
        {
          scenario: tx(
            "Kamu sell EURUSD dengan SL di 1,1030. Candle di chart paling tinggi hanya 1,1028, tetapi posisimu tertutup kena SL. Apa penyebab yang paling mungkin?",
            "You sold EURUSD with an SL at 1.1030. The chart's candles only reached 1.1028, yet your position was stopped out. What's the most likely cause?",
          ),
          options: [
            tx("Broker pasti curang", "The broker must be cheating"),
            tx("SL sell dicek terhadap harga ask, dan spread melebar", "A sell's SL is checked against the ask, and the spread widened"),
            tx("Trailing stop aktif sendiri", "A trailing stop switched itself on"),
          ],
          answer: 1,
          explain: tx(
            "Chart digambar dari harga bid, sedangkan posisi sell ditutup di ask. Saat spread melebar menjadi 3 pip, ask mencapai 1,1031 walaupun bid hanya 1,1028.",
            "The chart is drawn from the bid, but a sell closes at the ask. When the spread widened to 3 pips, the ask reached 1.1031 even though the bid only reached 1.1028.",
          ),
        },
        {
          scenario: tx(
            "Kamu memasang pending order GTC minggu lalu karena ada setup. Setup itu sudah batal, tetapi ordernya masih ada. Apa yang sebaiknya dilakukan?",
            "Last week you placed a GTC pending order for a setup. That setup is no longer valid, but the order is still there. What should you do?",
          ),
          options: [
            tx("Biarkan, siapa tahu terisi", "Leave it, it might fill"),
            tx("Hapus order itu", "Delete the order"),
            tx("Ganti menjadi market order", "Turn it into a market order"),
          ],
          answer: 1,
          explain: tx(
            "Order GTC aktif sampai terisi atau dihapus. Jika terisi nanti, kamu masuk tanpa alasan yang masih berlaku. Hapus order yang sudah tidak relevan.",
            "A GTC order stays active until it fills or is deleted. If it fills later, you're in without a reason that still holds. Delete orders that are no longer relevant.",
          ),
        },
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum menekan tombol order", "Checklist before you press the order button"),
      items: [
        tx("Arahnya benar: Buy atau Sell", "The direction is right: Buy or Sell"),
        tx("Jenis ordernya sesuai rencana", "The order type matches the plan"),
        tx("Level pending order berada di sisi harga yang benar", "The pending order's level is on the right side of price"),
        tx("SL dan TP sudah terisi", "The SL and TP are filled in"),
        tx("Ukuran lot sesuai batas risiko", "The lot size fits the risk limit"),
        tx("Tidak ada berita besar dalam waktu dekat, atau saya sudah memperhitungkannya", "No big news is due soon, or I've allowed for it"),
        tx("Pending order lama yang tidak relevan sudah dihapus", "Old pending orders that no longer apply are deleted"),
      ],
    },
  ],
  sources: [
    { title: "Order Types", publisher: "MetaTrader 4 Help", url: "https://www.metatrader4.com/en/trading-platform/help/positions/orders" },
    { title: "Jenis Order Forex: Market, Limit, Stop", publisher: "Forex-Basics.com", url: "https://forex-basics.com/id/konsep/jenis-order-forex-market-limit-stop/" },
    { title: "Jenis Order Forex", publisher: "Forex Mechanics", url: "https://forexmechanics.com/id/dasar-forex/jenis-order-forex/" },
    { title: "Order Types Explained", publisher: "FXRanking", url: "https://www.fxranking.com/education/forex-terms/order-types-explained/" },
    { title: "MetaTrader Order Types", publisher: "Darwinex", url: "https://help.darwinex.com/metatrader-order-types" },
    { title: "Order Types", publisher: "ForexBasics.org", url: "https://forexbasics.org/learn/order-types/" },
    { title: "FX Order Types", publisher: "FX Textbook", url: "https://fxtextbook.com/id/guides/fx-order-types" },
    { title: "Order Types", publisher: "MetaTrader 5 Mobile Help", url: "https://www.metatrader5.com/en/mobile-trading/iphone/help/trade/general_concept/order_types" },
    { title: "Performing Deals", publisher: "MetaTrader 5 Help", url: "https://www.metatrader5.com/en/terminal/help/trading/performing_deals" },
    { title: "Forex Order Types Explained", publisher: "FX-Brokers.info", url: "https://fx-brokers.info/guides/forex-order-types-explained" },
  ],
  sourcesNote: tx(
    "Pembanding: ForexBrokerListing, HSB, ESA FX (esafx.co.id), VestNorth, dan Forex.eu.com. Aturan dan fitur bisa berbeda di tiap broker.",
    "Also compared: ForexBrokerListing, HSB, ESA FX (esafx.co.id), VestNorth and Forex.eu.com. Rules and features can differ between brokers.",
  ),
}
