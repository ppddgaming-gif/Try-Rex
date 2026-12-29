import type { Lesson } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi Tipe Broker" and "Materi Broker Legal dan Ilegal" (Data Learn
// 101, Level 1). Selected and trimmed for beginners, meaning unchanged; [n]
// points at each handout's source list, kept in its order. Rules and
// supervisors carry the date the handout gives. The legal-broker handout's
// own section on execution types is not repeated: it links to "Tipe Broker".
// No broker is recommended or linked to open an account.

export const brokerTypes: Lesson = {
  slug: "tipe-broker",
  level: 1,
  minutes: 7,
  title: tx("Tipe-tipe broker forex", "Types of forex broker"),
  summary: tx(
    "Ke mana ordermu pergi, siapa lawan transaksimu, dan dari mana broker mendapat uang.",
    "Where your order goes, who is on the other side of your trade, and how the broker earns its money.",
  ),
  material: ["Materi Tipe Broker"],
  blocks: [
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx(
          "Istilah tipe broker sebenarnya menjawab dua pertanyaan berbeda: bagaimana order diproses (dealing desk, STP, ECN), dan siapa yang menanggung risikonya (A-book, B-book, hybrid).",
          "\"Broker type\" really answers two separate questions: how the order is processed (dealing desk, STP, ECN), and who carries the risk (A-book, B-book, hybrid).",
        ),
        tx("Dealing desk berarti broker menjadi lawan transaksimu. STP dan ECN meneruskan order ke pihak luar.", "A dealing desk means the broker is your counterparty. STP and ECN pass the order on to outside parties."),
        tx("Banyak broker memakai model hybrid: sebagian risiko ditahan, sebagian dialihkan [4][6][8].", "Many brokers use a hybrid model: some risk is kept, some passed on [4][6][8]."),
        tx("Label \"ECN\", \"STP\", atau \"NDD\" bukan jaminan. Istilah ini tidak punya satu definisi hukum yang baku [4].", "An \"ECN\", \"STP\" or \"NDD\" label is no guarantee. These terms have no single legal definition [4]."),
        tx("Yang perlu dibandingkan adalah izin, isi perjanjian, dan biaya total, bukan labelnya.", "What to compare is the licence, the agreement and the total cost, not the label."),
      ],
    },
    { kind: "heading", text: tx("Bagian 1: bagaimana order diproses", "Part 1: how the order is processed") },
    {
      kind: "points",
      title: tx("Dealing desk (market maker)", "Dealing desk (market maker)"),
      items: [
        tx(
          "Broker mengambil sisi berlawanan dari ordermu. Saat kamu membeli, broker yang menjual. Broker juga bisa mencocokkan order nasabah yang berlawanan di dalam sistemnya sendiri [4][7].",
          "The broker takes the other side of your order. When you buy, the broker sells. It can also match opposite client orders inside its own system [4][7].",
        ),
        tx("Kelebihan: spread biasanya tetap, eksekusi cepat, dan bisa dimulai dengan modal kecil [2].", "Upside: usually a fixed spread, fast execution, and you can start with little capital [2]."),
        tx(
          "Kekurangan: ada konflik kepentingan, dan requote bisa muncul saat pasar bergejolak [2]. Requote berarti harga berubah sebelum order terisi, lalu kamu ditawari harga baru.",
          "Downside: a conflict of interest, and requotes when the market is volatile [2]. A requote means the price changes before the order fills and you're offered a new one.",
        ),
      ],
    },
    {
      kind: "points",
      title: tx("STP (straight-through processing)", "STP (straight-through processing)"),
      items: [
        tx(
          "Order diteruskan otomatis ke penyedia likuiditas, misalnya bank, tanpa campur tangan meja dealer. Broker biasanya menambahkan markup pada spread [2][4][7].",
          "The order is passed automatically to a liquidity provider, a bank for example, with no dealer stepping in. The broker usually adds a markup to the spread [2][4][7].",
        ),
        tx("Kelebihan: prosesnya otomatis dan harga mengikuti penyedia likuiditas.", "Upside: an automatic process, with prices following the liquidity provider."),
        tx("Kekurangan: spread bisa melebar dan slippage bisa terjadi saat pasar bergerak cepat atau ada berita [2][4].", "Downside: spreads can widen and slippage can happen in fast markets or around news [2][4]."),
      ],
    },
    {
      kind: "points",
      title: tx("ECN (electronic communication network)", "ECN (electronic communication network)"),
      items: [
        tx("Order masuk ke jaringan elektronik yang mempertemukan banyak peserta, seperti bank, institusi, dan trader [2][7].", "The order goes into an electronic network that brings many participants together, such as banks, institutions and traders [2][7]."),
        tx("Kelebihan: spread mentah sangat tipis dan harganya lebih transparan [2].", "Upside: very thin raw spreads and more transparent prices [2]."),
        tx(
          "Kekurangan: ada komisi per lot, dan modal awal yang diminta biasanya lebih besar [2]. Spread tipis itu hanya berlaku untuk volume yang tersedia di harga terbaik [4].",
          "Downside: a commission per lot, and usually a bigger starting deposit [2]. The thin spread only applies to the volume available at the best price [4].",
        ),
      ],
    },
    { kind: "p", text: tx("STP dan ECN sering disebut bersama sebagai NDD (no dealing desk).", "STP and ECN are often called NDD (no dealing desk) together.") },
    {
      kind: "table",
      head: [tx("Aspek", "Aspect"), tx("Dealing desk", "Dealing desk"), tx("STP", "STP"), tx("ECN", "ECN")],
      rows: [
        [tx("Lawan transaksi", "Counterparty"), tx("Broker", "The broker"), tx("Biasanya dialihkan ke penyedia likuiditas", "Usually passed to a liquidity provider"), tx("Peserta lain di jaringan", "Other participants on the network")],
        [tx("Spread", "Spread"), tx("Biasanya tetap", "Usually fixed"), tx("Mengambang, ada markup", "Floating, with a markup"), tx("Mengambang, sangat tipis", "Floating, very thin")],
        [tx("Komisi", "Commission"), tx("Umumnya tidak ada", "Usually none"), tx("Kadang ada", "Sometimes"), tx("Ada, per lot", "Yes, per lot")],
        [tx("Saat pasar bergejolak", "In volatile markets"), tx("Bisa requote", "Requotes possible"), tx("Spread melebar, bisa slippage", "Wider spread, slippage possible"), tx("Spread melebar, bisa slippage", "Wider spread, slippage possible")],
        [tx("Sering dinilai cocok untuk", "Often seen as suiting"), tx("Modal kecil", "Small accounts"), tx("Swing trader", "Swing traders"), tx("Scalper, modal lebih besar", "Scalpers, bigger accounts")],
      ],
      note: tx(
        "Tabel ini gambaran umum. Praktik tiap broker bisa berbeda, bahkan antar jenis akun di broker yang sama.",
        "This table is a general picture. Each broker's practice can differ, even between account types at the same broker.",
      ),
    },
    { kind: "heading", text: tx("Bagian 2: siapa yang menanggung risiko", "Part 2: who carries the risk") },
    {
      kind: "table",
      head: [tx("Model", "Model"), tx("Cara kerja", "How it works"), tx("Pendapatan broker", "Broker's income"), tx("Konflik kepentingan", "Conflict of interest")],
      rows: [
        [
          tx("A-book", "A-book"),
          tx("Risiko dialihkan ke pihak luar", "Risk passed to outside parties"),
          tx("Markup spread dan komisi, terlepas nasabah untung atau rugi [5]", "Spread markup and commission, whether the client wins or loses [5]"),
          tx("Lebih rendah, tetapi tetap ada", "Lower, but still there"),
        ],
        [
          tx("B-book", "B-book"),
          tx("Risiko ditahan sendiri oleh broker", "Risk kept by the broker"),
          tx("Spread, komisi, dan kerugian bersih nasabah [5]", "Spread, commission and clients' net losses [5]"),
          tx("Paling tinggi", "Highest"),
        ],
        [
          tx("Hybrid", "Hybrid"),
          tx("Sebagian ditahan, sebagian dialihkan", "Some kept, some passed on"),
          tx("Gabungan keduanya", "A mix of both"),
          tx("Ada pada bagian yang ditahan [5]", "On the part that's kept [5]"),
        ],
      ],
      note: tx(
        "\"Book\" adalah daftar posisi terbuka milik broker. A-book dan B-book adalah istilah industri, bukan istilah hukum [8].",
        "The \"book\" is the broker's list of open positions. A-book and B-book are industry terms, not legal ones [8].",
      ),
    },
    {
      kind: "table",
      head: [tx("Harga bergerak", "Price moves"), tx("Nasabah", "Client"), tx("Broker B-book", "B-book broker"), tx("Broker A-book", "A-book broker")],
      rows: [
        [tx("Naik 20 pip", "Up 20 pips"), tx("+US$200", "+US$200"), tx("−US$200", "−US$200"), tx("+US$5", "+US$5")],
        [tx("Turun 20 pip", "Down 20 pips"), tx("−US$200", "−US$200"), tx("+US$200", "+US$200"), tx("+US$5", "+US$5")],
      ],
      note: tx(
        "Ilustrasi: nasabah membeli 1 lot EURUSD (US$10 per pip). Markup broker A-book 0,5 pip. Biaya lain diabaikan. Di sinilah letak konfliknya: pada B-book, hasil broker berlawanan dengan hasilmu. A-book juga punya kepentingan sendiri, yaitu mendorong nasabah sering bertransaksi, karena pendapatannya naik bersama volume [8].",
        "Illustration: a client buys 1 lot of EURUSD (US$10 per pip). The A-book broker's markup is 0.5 pip. Other costs are ignored. That's where the conflict lies: with a B-book, the broker's result is the opposite of yours. An A-book has its own interest too: getting clients to trade often, because its income rises with volume [8].",
      ),
    },
    {
      kind: "p",
      text: tx(
        "Contoh cara kerja hybrid: nasabah membeli total 50 lot dan menjual 30 lot. Order yang berlawanan saling menutup, sehingga tersisa 20 lot. Jika batas risiko broker 8 lot, broker menahan 8 lot dan mengalihkan 12 lot ke pihak luar. Broker juga bisa memilah berdasarkan profil: order nasabah yang diperkirakan untung diteruskan, dan yang diperkirakan rugi ditahan [6].",
        "A hybrid at work: clients buy 50 lots in total and sell 30. Opposite orders cancel out, leaving 20 lots. If the broker's risk limit is 8 lots, it keeps 8 and passes 12 to outside parties. Brokers can also sort by profile: orders from clients expected to win are passed on, and those expected to lose are kept [6].",
      ),
    },
    { kind: "heading", text: tx("Label dan kenyataan", "Labels and reality") },
    {
      kind: "table",
      head: [tx("Klaim yang sering terdengar", "A common claim"), tx("Yang lebih tepat", "Closer to the truth")],
      rows: [
        [
          tx("\"ECN dan STP bebas konflik kepentingan\" [1][2]", "\"ECN and STP are free of conflicts of interest\" [1][2]"),
          tx("Labelnya tidak membuktikan itu. STP menjelaskan otomatisasi proses, bukan berapa risiko yang dialihkan [3].", "The label doesn't prove it. STP describes an automated process, not how much risk is passed on [3]."),
        ],
        [
          tx("\"Market maker pasti penipu\"", "\"Market makers are always crooks\""),
          tx("Modelnya legal dan diawasi di banyak negara. Masalahnya ada pada konflik yang disembunyikan dan harga yang tidak wajar [4].", "The model is legal and supervised in many countries. The problem is a hidden conflict and unfair prices [4]."),
        ],
        [tx("\"A-book pasti eksekusinya lebih bagus\"", "\"A-book always executes better\""), tx("Tidak ada jaminan. Kualitas eksekusi harus dilihat dari datanya [3].", "No guarantee. Execution quality has to be judged from the data [3].")],
        [tx("\"ECN selalu lebih murah\"", "\"ECN is always cheaper\""), tx("Tergantung spread rata-rata dibanding komisinya [4].", "It depends on the average spread against the commission [4].")],
        [tx("\"Spread mulai 0,0 pip\"", "\"Spreads from 0.0 pips\""), tx("Itu angka terendah, bukan rata-rata [4].", "That's the lowest, not the average [4].")],
      ],
      note: tx(
        "Sumber-sumber materi ini tidak sepenuhnya sepakat. Artikel dari broker cenderung menyebut STP dan ECN bebas konflik. Sumber yang membahas regulasi lebih hati-hati.",
        "This lesson's sources don't fully agree. Articles from brokers tend to call STP and ECN conflict-free. Sources on regulation are more careful.",
      ),
    },
    {
      kind: "callout",
      tone: "warning",
      title: tx("Kasus nyata: FXCM", "A real case: FXCM"),
      text: tx(
        "Pada Februari 2017, regulator AS (CFTC) menjatuhkan denda US$7 juta kepada FXCM. Broker ini memasarkan diri sebagai \"No Dealing Desk\", tetapi menyembunyikan hubungannya dengan market maker utama yang menyetor kembali sekitar 70% pendapatannya. FXCM juga setuju menarik registrasinya di AS [4][8]. Pelajarannya: periksa dokumen, jangan percaya label.",
        "In February 2017, the US regulator (CFTC) fined FXCM US$7 million. The broker marketed itself as \"No Dealing Desk\" but hid its ties to its main market maker, which paid back about 70% of its revenue. FXCM also agreed to withdraw its US registration [4][8]. The lesson: check the documents, don't trust the label.",
      ),
    },
    { kind: "heading", text: tx("Menghitung biaya total", "Working out the total cost") },
    {
      kind: "table",
      head: [tx("Akun", "Account"), tx("Spread", "Spread"), tx("Komisi pulang-pergi", "Round-trip commission"), tx("Total biaya", "Total cost")],
      rows: [
        [tx("A: tanpa komisi", "A: no commission"), tx("1,2 pip = US$12", "1.2 pips = US$12"), tx("US$0", "US$0"), tx("US$12", "US$12")],
        [tx("B: raw spread", "B: raw spread"), tx("0,2 pip = US$2", "0.2 pip = US$2"), tx("US$6", "US$6"), tx("US$8", "US$8")],
      ],
      note: tx(
        "Ilustrasi: 1 lot EURUSD, US$10 per pip. Dalam contoh ini akun B lebih murah. Tetapi jika spread rata-rata akun A di bawah 0,8 pip, akun A yang lebih murah. Untuk posisi menginap, tambahkan juga biaya swap. Biaya paling terasa bagi trader dengan target kecil: biaya US$8 setara 0,8 pip, yaitu 16% dari target 5 pip, tetapi hanya 1,6% dari target 50 pip.",
        "Illustration: 1 lot of EURUSD, US$10 per pip. In this example account B is cheaper. But if account A's average spread is under 0.8 pip, A is cheaper. For overnight positions, add the swap too. Costs hurt most with small targets: US$8 equals 0.8 pip, which is 16% of a 5-pip target but only 1.6% of a 50-pip one.",
      ),
    },
    { kind: "related", slugs: ["swap"] },
    { kind: "heading", text: tx("Cara mengecek model broker", "How to check a broker's model") },
    {
      kind: "points",
      items: [
        tx("Perjanjian nasabah: cari kata \"principal\" atau \"counterparty\". Itu menandakan broker adalah lawan transaksimu [8].", "The client agreement: look for \"principal\" or \"counterparty\". It means the broker is on the other side of your trade [8]."),
        tx("Kebijakan eksekusi order: ke mana order dikirim dan bagaimana slippage ditangani [4].", "The order execution policy: where orders are sent and how slippage is handled [4]."),
        tx("Kebijakan konflik kepentingan: apakah risiko nasabah dialihkan penuh, sebagian, atau tidak sama sekali [4].", "The conflicts-of-interest policy: whether client risk is passed on fully, partly or not at all [4]."),
        tx("Tanya secara tertulis dan simpan jawabannya.", "Ask in writing and keep the answer."),
      ],
    },
    {
      kind: "points",
      title: tx("Pertanyaan yang bisa diajukan ke broker", "Questions to ask a broker"),
      items: [
        tx("Apakah perusahaan Anda lawan transaksi saya?", "Is your company my counterparty?"),
        tx("Risiko apa yang ditahan, dan apa yang dialihkan? Apakah berbeda antar jenis akun?", "What risk do you keep, and what do you pass on? Does it differ between account types?"),
        tx("Dari mana harga acuannya?", "Where do your reference prices come from?"),
        tx("Jika slippage menguntungkan saya, apakah saya juga mendapatkannya?", "If slippage goes in my favour, do I get it too?"),
      ],
    },
    {
      kind: "p",
      text: tx(
        "Jawaban jelas adalah tanda baik, termasuk jika broker mengaku memakai B-book sebagian. Jawaban yang mengelak adalah peringatan [8].",
        "A clear answer is a good sign, even if the broker admits to a partial B-book. An evasive answer is a warning [8].",
      ),
    },
    { kind: "heading", text: tx("Broker lokal dan internasional", "Local and international brokers") },
    {
      kind: "points",
      items: [
        tx(
          "Broker lokal berizin di Indonesia, sehingga sengketa lebih mudah diurus. Umumnya leverage lebih rendah, spread lebih besar, dan pilihan instrumen lebih sedikit [1].",
          "A local broker is licensed in Indonesia, so disputes are easier to handle. Leverage is usually lower, spreads bigger and the choice of instruments smaller [1].",
        ),
        tx(
          "Broker internasional diatur regulator negara asalnya. Leverage-nya bisa sangat tinggi, tetapi sengketa lebih sulit diurus dari Indonesia [1]. Izin luar negeri tidak menggantikan izin di Indonesia.",
          "An international broker is supervised by its home country's regulator. Leverage can be very high, but disputes are harder to handle from Indonesia [1]. A foreign licence doesn't replace an Indonesian one.",
        ),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Pengawas forex sejak 10 Januari 2025", "The forex supervisor since 10 January 2025"),
      text: tx(
        "Pembagian lokal dan internasional soal izin, bukan cara eksekusi. Sumber [1] masih menyebut Bappebti sebagai pengawas forex. Sejak 10 Januari 2025 pengawasannya berada di Bank Indonesia [9]. Cara mengecek izin dibahas di pelajaran Broker Legal dan Ilegal.",
        "Local versus international is about the licence, not execution. Source [1] still names Bappebti as the forex supervisor. Since 10 January 2025 supervision sits with Bank Indonesia [9]. How to check a licence is covered in the Legal and Illegal Brokers lesson.",
      ),
    },
    { kind: "related", slugs: ["broker-legal-ilegal"] },
    {
      kind: "steps",
      title: tx("Jadi, pilih yang mana?", "So which should you choose?"),
      items: [
        tx("Pastikan izinnya dulu. Tipe eksekusi tidak ada artinya jika brokernya ilegal.", "Check the licence first. The execution type means nothing if the broker is illegal."),
        tx("Baca siapa lawan transaksimu dan bagaimana konflik kepentingan dikelola.", "Read who your counterparty is and how conflicts of interest are handled."),
        tx("Hitung biaya total sesuai gaya tradingmu.", "Work out the total cost for your trading style."),
        tx(
          "Coba akun demo, lalu amati spread saat pasar tenang dan saat ada berita. Ingat, eksekusi demo bisa berbeda dari akun asli.",
          "Try a demo account, and watch the spread when the market is calm and around news. Remember that demo execution can differ from a real account.",
        ),
      ],
    },
    {
      kind: "callout",
      tone: "warning",
      title: tx("Tipe broker tidak menentukan untung atau rugimu", "The broker type doesn't decide whether you win or lose"),
      text: tx(
        "Data CFTC untuk kuartal II 2021 sampai kuartal I 2022 menunjukkan sekitar dua pertiga akun forex ritel di AS merugi [8].",
        "CFTC data for Q2 2021 to Q1 2022 show about two thirds of US retail forex accounts lost money [8].",
      ),
    },
  ],
  sources: [
    { title: "Jenis-Jenis Broker Forex di Indonesia (artikel promosi broker)", publisher: "Didimax", url: "https://www.didimax.co.id/pusat-edukasi-gratis-id/jenis-jenis-broker-forex-di-indonesia-panduan-lengkap-untuk-trader-32571" },
    { title: "Perbedaan Jenis Broker Forex Berdasarkan Model Eksekusi (artikel promosi broker)", publisher: "Didimax", url: "https://www.didimax.co.id/pusat-edukasi-gratis-id/perbedaan-jenis-broker-forex-berdasarkan-model-eksekusi-32575" },
    { title: "Model Eksekusi", publisher: "Forex Mechanics", url: "https://forexmechanics.com/id/memilih-broker/model-eksekusi/" },
    { title: "Broker Execution Models", publisher: "Capital24", url: "https://capital24.org/en/academy/brokers-safety/broker-execution-models/" },
    { title: "Forex Brokerage Business Model (penyedia software broker)", publisher: "TradeCore", url: "https://tradecore.com/resources/blog/forex-brokerage-business-model" },
    { title: "A-Book, B-Book and Hybrid Models (penyedia software broker)", publisher: "Devexperts", url: "https://devexperts.com/blog/a-book-b-book-and-hybrid-models-in-forex-brokerage/" },
    { title: "Types of Brokers (artikel broker)", publisher: "Admiral Markets", url: "https://admiralmarkets.com/education/articles/general-trading/types-of-brokers-ecn-stp" },
    { title: "A-Book and B-Book", publisher: "Kagels Trading", url: "https://kagels-trading.com/blog/a-book-b-book/" },
    { title: "Siaran pers pengalihan tugas Bappebti, 10 Januari 2025", publisher: "Bank Indonesia", url: "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_270625.aspx" },
  ],
}

export const legalBrokers: Lesson = {
  slug: "broker-legal-ilegal",
  level: 1,
  minutes: 7,
  title: tx("Mengenali broker legal dan ilegal", "Telling legal brokers from illegal ones"),
  summary: tx(
    "Cara memeriksa izin broker di Indonesia, tanda-tanda broker ilegal, dan langkah jika terlanjur menyetor.",
    "How to check a broker's licence in Indonesia, the signs of an illegal broker, and what to do if you've already paid in.",
  ),
  material: ["Materi Broker Legal dan Ilegal"],
  blocks: [
    {
      kind: "callout",
      tone: "note",
      title: tx("Kondisi per Desember 2026", "As of December 2026"),
      text: tx(
        "Datanya diambil dari situs resmi regulator. Aturan dan pengawas bisa berubah, jadi cek ulang di situs regulator sebelum memakai informasi ini.",
        "The data comes from the regulators' official sites. Rules and supervisors can change, so check the regulator's site again before relying on this.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx(
          "Broker legal di Indonesia punya izin dari otoritas Indonesia yang sesuai dengan produknya. Izin dari negara lain tidak menggantikannya.",
          "A legal broker in Indonesia holds a licence from the Indonesian authority for its product. A licence from another country doesn't replace it.",
        ),
        tx("Sejak 10 Januari 2025, pengawas derivatif forex adalah Bank Indonesia (BI), bukan lagi Bappebti [1][2].", "Since 10 January 2025, the supervisor of forex derivatives is Bank Indonesia (BI), no longer Bappebti [1][2]."),
        tx("Selalu cek izin langsung di situs regulator, bukan dari logo atau nomor izin yang ditampilkan broker.", "Always check the licence on the regulator's own site, not from a logo or licence number the broker shows."),
        tx("Janji untung pasti, setoran ke rekening pribadi, dan penarikan yang dipersulit adalah tanda bahaya utama.", "Promised profits, deposits to a personal account and blocked withdrawals are the main warning signs."),
        tx("Legal dan tipe broker adalah dua hal berbeda. Label seperti \"ECN\" tidak membuktikan broker itu berizin.", "Being legal and the broker type are two different things. A label such as \"ECN\" doesn't prove the broker is licensed."),
      ],
    },
    { kind: "heading", text: tx("Siapa mengawasi apa di Indonesia", "Who supervises what in Indonesia") },
    {
      kind: "table",
      head: [tx("Produk", "Product"), tx("Pengawas", "Supervisor"), tx("Tempat cek izin", "Where to check the licence")],
      rows: [
        [
          tx("Derivatif forex dan pasar uang (disebut Derivatif PUVA)", "Forex and money-market derivatives (called Derivatif PUVA)"),
          tx("Bank Indonesia", "Bank Indonesia"),
          tx("Direktori lembaga berizin BI, kategori Pialang Derivatif PUVA [3]", "BI's directory of licensed institutions, under Pialang Derivatif PUVA [3]"),
        ],
        [tx("Perdagangan berjangka berbasis komoditas", "Commodity futures trading"), tx("Bappebti", "Bappebti"), tx("ceklegalitas.bappebti.go.id [4]", "ceklegalitas.bappebti.go.id [4]")],
        [
          tx("Derivatif keuangan di pasar modal dan aset kripto", "Capital-market financial derivatives and crypto assets"),
          tx("OJK", "OJK"),
          tx("Kontak OJK 157 atau WhatsApp 081157157157 [5]", "OJK contact line 157 or WhatsApp 081157157157 [5]"),
        ],
      ],
      note: tx(
        "Aturan BI untuk Derivatif PUVA berlaku sejak 1 Desember 2025. Pelaku lama yang sudah mendaftar ke BI sebelum 30 Mei 2025 ditetapkan sebagai pihak berizin, dan wajib beroperasi sesuai izin itu paling lambat 2 November 2026 [2]. Jadi untuk forex, klaim \"terdaftar di Bappebti\" saja sudah tidak cukup. Cek juga di BI.",
        "BI's rules for Derivatif PUVA apply from 1 December 2025. Existing firms that registered with BI before 30 May 2025 were made licensed parties and had to operate under that licence by 2 November 2026 at the latest [2]. So for forex, \"registered with Bappebti\" alone is no longer enough. Check with BI as well.",
      ),
    },
    { kind: "heading", text: tx("Perbedaan broker legal dan ilegal", "Legal and illegal brokers compared") },
    {
      kind: "table",
      head: [tx("Aspek", "Aspect"), tx("Legal", "Legal"), tx("Ilegal", "Illegal")],
      rows: [
        [tx("Izin", "Licence"), tx("Punya izin regulator", "Licensed by a regulator"), tx("Tidak punya izin", "No licence")],
        [tx("Nama perusahaan", "Company name"), tx("Memuat kata \"Berjangka\" atau \"Futures\"", "Contains \"Berjangka\" or \"Futures\""), tx("Bermacam-macam, sering memakai kata \"Forex\"", "Varies, often uses the word \"Forex\"")],
        [
          tx("Setoran dana", "Deposits"),
          tx("Ke rekening terpisah (segregated account) khusus dana nasabah", "Into a separate (segregated) account for client money"),
          tx("Ke rekening perusahaan atau rekening pribadi pengurus", "Into the company's account or a manager's personal account"),
        ],
        [tx("Petugas", "Staff"), tx("Wakil pialang yang berizin", "A licensed broker representative"), tx("Tidak ada wakil berizin", "No licensed representative")],
        [
          tx("Transaksi", "Trades"),
          tx("Dilaporkan ke bursa dan didaftarkan ke lembaga kliring", "Reported to the exchange and registered with a clearing house"),
          tx("Tidak jelas dilaporkan ke mana, tidak ada penjamin", "Unclear where they're reported, no guarantor"),
        ],
        [tx("Alamat kantor", "Office address"), tx("Dicantumkan", "Listed"), tx("Tidak ada atau palsu", "Missing or fake")],
      ],
      note: tx(
        "Tabel ini berdasarkan materi Bappebti tahun 2021 [6]. Untuk forex, baca \"izin regulator\" sebagai izin BI. Nama perusahaan hanya petunjuk awal, karena mudah ditiru. Penentunya tetap izin di situs regulator.",
        "This table is based on Bappebti's 2021 material [6]. For forex, read \"licensed by a regulator\" as licensed by BI. The company name is only a first hint, because it's easy to copy. What decides it is the licence on the regulator's site.",
      ),
    },
    {
      kind: "steps",
      title: tx("Cara cek broker dalam 6 langkah", "Checking a broker in 6 steps"),
      items: [
        tx("Catat nama badan hukumnya, bukan hanya nama merek atau aplikasinya. Biasanya ada di bagian bawah situs dan di perjanjian.", "Note the legal entity's name, not just the brand or app. It's usually at the bottom of the site and in the agreement."),
        tx("Tentukan produknya, lalu pilih regulator yang tepat dari tabel di atas.", "Work out the product, then pick the right regulator from the table above."),
        tx("Cari nama itu di situs regulator. Ketik sendiri alamat situsnya, jangan klik tautan dari broker.", "Search for that name on the regulator's site. Type the address yourself; don't click a link from the broker."),
        tx(
          "Cocokkan detailnya: alamat situs, nomor telepon, dan alamat kantor. Penipu bisa menyalin nama dan nomor izin perusahaan asli, lalu mengganti kontaknya [7].",
          "Match the details: website, phone number and office address. Scammers can copy a real firm's name and licence number and swap in their own contacts [7].",
        ),
        tx("Periksa rekening tujuan. Dana harus masuk ke rekening terpisah atas nama perusahaan pialang, bukan rekening pribadi.", "Check the receiving account. Money must go into a separate account in the broker firm's name, not a personal one."),
        tx(
          "Baca perjanjian dan aturan penarikan dana sebelum menyetor. Bappebti mencatat setoran sebelum perjanjian ditandatangani sebagai salah satu pelanggaran yang sering diadukan [6].",
          "Read the agreement and the withdrawal rules before paying in. Bappebti lists deposits taken before the agreement is signed as one of the violations most often reported [6].",
        ),
      ],
    },
    {
      kind: "callout",
      tone: "warning",
      title: tx("Satu langkah gagal sudah cukup", "One failed step is enough"),
      text: tx("Jika satu langkah saja gagal, tunda setoran dan tanyakan ke regulator.", "If even one step fails, hold off on the deposit and ask the regulator."),
    },
    { kind: "heading", text: tx("Tanda-tanda broker ilegal", "Signs of an illegal broker") },
    {
      kind: "points",
      title: tx("Saat menawarkan", "When they make the offer"),
      items: [
        tx("Menjanjikan keuntungan tinggi, pasti, atau pendapatan tetap [4][7]. Aturan BI sendiri melarang pialang menjamin keuntungan [2].", "Promising high, certain profits or a fixed income [4][7]. BI's own rules forbid brokers from guaranteeing profit [2]."),
        tx("Menghubungi tiba-tiba lewat media sosial, aplikasi kencan, atau pesan, lalu mendesak agar cepat setor [7][8].", "Contacting you out of the blue on social media, dating apps or messages, then pushing you to pay in fast [7][8]."),
        tx("Menawarkan \"titip trading\", paket investasi, atau skema berjenjang seperti MLM dan Ponzi [6].", "Offering \"managed trading\", investment packages, or tiered schemes like MLM and Ponzi [6]."),
        tx("Memperkenalkan broker luar negeri tanpa izin untuk merekrut investor baru [4].", "Introducing unlicensed foreign brokers to recruit new investors [4]."),
      ],
    },
    {
      kind: "points",
      title: tx("Pada situs dan identitas", "On the website and identity"),
      items: [
        tx("Meniru situs broker resmi atau mencatut logo instansi pemerintah [6].", "Copying a licensed broker's site or misusing government agency logos [6]."),
        tx("Tidak punya alamat kantor yang bisa diverifikasi, atau layanan pelanggannya hanya nomor WhatsApp [8].", "No office address that can be verified, or customer service that's only a WhatsApp number [8]."),
        tx("Hanya menerima setoran dalam aset kripto [8].", "Only accepting deposits in crypto assets [8]."),
      ],
    },
    {
      kind: "points",
      title: tx("Setelah menyetor", "After you've paid in"),
      items: [
        tx("Keuntungan kecil dibayar di awal supaya korban menambah setoran, lalu akun dibekukan [7].", "Small profits are paid out early so the victim pays in more, then the account is frozen [7]."),
        tx(
          "Penarikan ditahan sampai korban membayar \"pajak\", komisi, atau setoran tambahan. Menurut CFTC, kamu tidak seharusnya membayar lagi untuk mengambil uangmu sendiri [8].",
          "Withdrawals are held until the victim pays a \"tax\", a commission or another deposit. According to the CFTC, you shouldn't have to pay again to take out your own money [8].",
        ),
        tx("Muncul pihak yang menawarkan jasa mengembalikan dana dengan biaya. Ini sering kali penipuan lanjutan [7].", "Someone turns up offering to recover your money for a fee. This is often a second scam [7]."),
      ],
    },
    { kind: "heading", text: tx("Legal bukan berarti bebas masalah", "Legal doesn't mean trouble-free") },
    {
      kind: "points",
      title: tx("Pelanggaran oleh pialang legal yang sering diadukan ke Bappebti [6]", "Violations by licensed brokers often reported to Bappebti [6]"),
      items: [
        tx("Petugas bertransaksi tanpa perintah tertulis dari nasabah.", "Staff trading without a written order from the client."),
        tx("Menjanjikan keuntungan yang tidak wajar.", "Promising unreasonable profits."),
        tx("Formulir pendaftaran atau akun demo diisi dan dijalankan oleh pihak pialang.", "Sign-up forms or demo accounts filled in and run by the broker."),
        tx("Dana nasabah tidak bisa ditarik.", "Client money that can't be withdrawn."),
      ],
    },
    {
      kind: "p",
      text: tx(
        "Izin mengurangi risiko, tetapi tidak menghapusnya. Trading di broker legal juga tetap berisiko rugi. Data CFTC dari dealer forex terdaftar di AS (kuartal II 2021 sampai kuartal I 2022) menunjukkan sekitar dua dari tiga nasabah merugi [8].",
        "A licence reduces the risk but doesn't remove it. Trading with a legal broker can still lose money. CFTC data from registered US forex dealers (Q2 2021 to Q1 2022) show about two in three clients lost money [8].",
      ),
    },
    {
      kind: "related",
      text: tx(
        "Dealing desk, STP, ECN, A-book dan B-book dibahas di pelajaran Tipe Broker. Market maker tidak otomatis ilegal: yang penting, broker menjelaskan modelnya secara terbuka dan diawasi regulator [9].",
        "Dealing desk, STP, ECN, A-book and B-book are covered in the Broker Types lesson. A market maker isn't automatically illegal: what matters is that the broker explains its model openly and is supervised [9].",
      ),
      slugs: ["tipe-broker"],
    },
    { kind: "heading", text: tx("Peran perusahaan dalam aturan Indonesia", "Company roles under Indonesian rules") },
    {
      kind: "table",
      head: [tx("Peran", "Role"), tx("Fungsi", "What it does")],
      rows: [
        [tx("Pialang", "Pialang (broker)"), tx("Melakukan transaksi untuk kepentingan nasabah. Inilah yang sehari-hari disebut broker [2].", "Trades on behalf of clients. This is what's normally called a broker [2].")],
        [tx("Pedagang", "Pedagang (dealer)"), tx("Bertransaksi untuk rekening sendiri atau kelompok usahanya. Dilarang bertransaksi untuk nasabah [2].", "Trades for its own account or its group. Forbidden from trading for clients [2].")],
        [tx("Penasihat", "Penasihat (adviser)"), tx("Memberi nasihat. Dilarang mengelola dana nasabah atau menjanjikan hasil tertentu [2].", "Gives advice. Forbidden from managing client money or promising a result [2].")],
      ],
      note: tx(
        "Transaksinya terbagi dua jalur [6]: multilateral, yaitu order banyak pihak dipertemukan di bursa berjangka; dan bilateral atau SPA (Sistem Perdagangan Alternatif), yaitu transaksi satu lawan satu di luar bursa antara pialang SPA dan pedagang SPA, yang tetap didaftarkan ke lembaga kliring dan dilaporkan ke bursa.",
        "Trades go down two routes [6]: multilateral, where many parties' orders are matched on a futures exchange; and bilateral, or SPA (alternative trading system), one-to-one trades off the exchange between an SPA broker and an SPA dealer, which are still registered with the clearing house and reported to the exchange.",
      ),
    },
    {
      kind: "points",
      title: tx("Pihak perantara lain", "Other intermediaries"),
      items: [
        tx("Introducing broker (IB): membawa nasabah ke broker lain dan menerima imbalan [9]. Rekomendasinya bisa bias karena ia dibayar.", "Introducing broker (IB): brings clients to another broker for a fee [9]. Its recommendations can be biased because it's paid."),
        tx("White label: memakai platform perusahaan lain dengan merek sendiri. Pastikan kamu tahu perusahaan mana yang memegang izin dan danamu.", "White label: another company's platform under its own brand. Make sure you know which company holds the licence and your money."),
      ],
    },
    {
      kind: "steps",
      title: tx("Jika terlanjur menyetor ke broker ilegal", "If you've already paid an illegal broker"),
      items: [
        tx("Hentikan semua setoran, termasuk \"biaya pencairan\".", "Stop every payment, including \"withdrawal fees\"."),
        tx("Simpan bukti: percakapan, bukti transfer, nomor rekening, alamat situs, dan tangkapan layar akun.", "Keep the evidence: chats, transfer receipts, account numbers, the website address and screenshots of the account."),
        tx(
          "Segera hubungi bankmu dan lapor ke Indonesia Anti-Scam Centre di iasc.ojk.go.id untuk mendukung pemblokiran rekening pelaku [5].",
          "Contact your bank straight away and report to the Indonesia Anti-Scam Centre at iasc.ojk.go.id to help get the scammer's account blocked [5].",
        ),
        tx("Laporkan entitasnya ke Satgas PASTI di sipasti.ojk.go.id atau Kontak OJK 157 [5].", "Report the entity to Satgas PASTI at sipasti.ojk.go.id or OJK contact line 157 [5]."),
        tx("Buat laporan ke kepolisian.", "File a police report."),
      ],
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx(
            "Sebuah akun media sosial menawarkan \"titip trading\" dengan profit 10% per bulan yang dijamin. Situsnya memasang logo Bappebti. Apa langkah yang tepat?",
            "A social media account offers \"managed trading\" with a guaranteed 10% profit a month. Its website shows the Bappebti logo. What's the right move?",
          ),
          options: [
            tx("Setor sedikit dulu untuk mencoba", "Pay in a little first to try it"),
            tx("Percaya karena ada logo Bappebti", "Trust it because of the Bappebti logo"),
            tx("Tolak: janji untung pasti dan titip trading adalah tanda bahaya, dan logo bukan bukti izin", "Refuse: guaranteed profit and managed trading are warning signs, and a logo proves nothing"),
          ],
          answer: 2,
          explain: tx(
            "Janji untung pasti dan \"titip trading\" adalah tanda broker ilegal [6][7], dan aturan BI melarang pialang menjamin keuntungan [2]. Logo mudah dicatut. Izin dicek langsung di situs regulator, dan untuk forex sejak 2025 di Bank Indonesia.",
            "Guaranteed profit and \"managed trading\" are signs of an illegal broker [6][7], and BI's rules forbid brokers from guaranteeing profit [2]. Logos are easy to misuse. Licences are checked on the regulator's own site, and for forex since 2025 that means Bank Indonesia.",
          ),
        },
        {
          scenario: tx(
            "Kamu ingin menarik dana, tetapi broker meminta \"pajak penarikan\" 15% dibayar dulu. Apa artinya?",
            "You want to withdraw, but the broker asks you to pay a 15% \"withdrawal tax\" first. What does that mean?",
          ),
          options: [
            tx("Wajar, semua broker memungut pajak di awal", "Normal, all brokers collect tax upfront"),
            tx("Tanda bahaya: kamu tidak seharusnya membayar lagi untuk mengambil uangmu sendiri", "A warning sign: you shouldn't have to pay again to take out your own money"),
            tx("Bayar saja agar dana cepat cair", "Just pay so the money comes out quickly"),
          ],
          answer: 1,
          explain: tx(
            "Menurut CFTC, kamu tidak seharusnya membayar lagi untuk mengambil uangmu sendiri [8]. Hentikan semua setoran, simpan bukti, hubungi bank, dan lapor ke Indonesia Anti-Scam Centre serta Satgas PASTI.",
            "According to the CFTC, you shouldn't have to pay again to take out your own money [8]. Stop all payments, keep the evidence, contact your bank, and report to the Indonesia Anti-Scam Centre and Satgas PASTI.",
          ),
        },
        {
          scenario: tx(
            "Nama dan nomor izin sebuah broker cocok dengan data regulator, tetapi nomor telepon dan alamat situsnya berbeda. Bagaimana menyikapinya?",
            "A broker's name and licence number match the regulator's records, but its phone number and website don't. How should you treat it?",
          ),
          options: [
            tx("Aman, nama dan nomornya sudah cocok", "Safe, the name and number match"),
            tx("Curigai: penipu bisa menyalin nama dan nomor izin lalu mengganti kontaknya", "Be suspicious: scammers can copy a name and licence number and swap the contacts"),
            tx("Tidak penting, yang penting spread-nya kecil", "It doesn't matter; what counts is a small spread"),
          ],
          answer: 1,
          explain: tx(
            "Cocokkan semua detail: alamat situs, nomor telepon, dan alamat kantor. Penipu bisa menyalin nama dan nomor izin perusahaan asli, lalu mengganti kontaknya [7]. Jika satu langkah gagal, tunda setoran dan tanyakan ke regulator.",
            "Match every detail: website, phone number and office address. Scammers can copy a real firm's name and licence number and swap in their own contacts [7]. If one step fails, hold off and ask the regulator.",
          ),
        },
      ],
    },
    {
      kind: "points",
      title: tx("Checklist sebelum setor", "Checklist before paying in"),
      items: [
        tx("Nama badan hukumnya ada di situs regulator Indonesia yang tepat", "The legal entity is on the right Indonesian regulator's site"),
        tx("Alamat situs dan kontaknya sama dengan data regulator", "The website and contacts match the regulator's records"),
        tx("Rekening tujuan adalah rekening terpisah atas nama perusahaan", "The receiving account is a separate account in the company's name"),
        tx("Tidak ada janji untung pasti atau titip trading", "No promised profit and no managed trading"),
        tx("Saya sudah membaca perjanjian, biaya, dan aturan penarikan", "I've read the agreement, the costs and the withdrawal rules"),
        tx("Saya tahu siapa lawan transaksi saya", "I know who my counterparty is"),
        tx("Saya sudah mencoba sendiri akun demonya", "I've tried the demo account myself"),
      ],
    },
  ],
  sources: [
    { title: "Siaran pers pengalihan tugas Bappebti ke OJK dan BI, 10 Januari 2025", publisher: "Bank Indonesia", url: "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_270625.aspx" },
    { title: "PADG Nomor 26 Tahun 2025 tentang Derivatif PUVA", publisher: "Bank Indonesia", url: "https://www.bi.go.id/id/publikasi/peraturan/Documents/PADG-262025.pdf" },
    { title: "Direktori lembaga berizin pasar keuangan", publisher: "Bank Indonesia", url: "https://www.bi.go.id/id/layanan/informasi-perizinan/pasar-keuangan/default.aspx" },
    { title: "Siaran pers pemblokiran 225 situs ilegal, 23 Mei 2025", publisher: "Bappebti", url: "https://bappebti.go.id/resources/docs/siaran_pers_2025_05_23_h57xb3k3_id.pdf" },
    { title: "Siaran pers Satgas PASTI, 18 Desember 2026", publisher: "OJK", url: "https://www.ojk.go.id/id/berita-dan-kegiatan/info-terkini/Pages/Satgas-PASTI-Hentikan-Kegiatan-Planet-Fitness-Walk-yang-Diduga-Melakukan-Penipuan-Investasi.aspx" },
    { title: "Pengaturan dan Penindakan di Bidang Perdagangan Berjangka Komoditi, 2021", publisher: "Bappebti", url: "https://bappebti.go.id/resources/docs/artikel_2021_03_18_s6be6x9s_id.pdf" },
    { title: "Forex trading scams", publisher: "FCA (Inggris)", url: "https://www.fca.org.uk/consumers/forex-trading-scams" },
    { title: "Eight Things You Should Know Before Trading Forex", publisher: "CFTC (Amerika Serikat)", url: "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CustomerAdvisory_MustKnowForex.html" },
    { title: "Report on the Survey on Retail OTC Leveraged Products, 2016", publisher: "IOSCO", url: "https://www.iosco.org/library/pubdocs/pdf/ioscopd550.pdf" },
    { title: "Quarterly Review Desember 2016, glosarium", publisher: "BIS", url: "https://www.bis.org/publ/qtrpdf/r_qt1612c.pdf" },
  ],
  sourcesNote: tx(
    "Penjelasan umum tanpa nomor sumber, seperti pendapatan tiap tipe broker dan white label, adalah pengetahuan umum industri.",
    "General explanations without a source number, such as each broker type's income and white labels, are general industry knowledge.",
  ),
}
