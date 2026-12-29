import type { Lesson } from "@/lib/learn/types"
import { tx } from "@/lib/learn/lessons/tx"

// From "Materi Swap" (Data Learn 101, Level 1). Focused on swap in a forex
// account; the handout's long part on swap as a derivative contract is cut
// to one paragraph, as the curriculum asks. [n] points at the handout's
// source list, kept in its order.

export const swap: Lesson = {
  slug: "swap",
  level: 1,
  minutes: 5,
  title: tx("Memahami swap", "Understanding swap"),
  summary: tx(
    "Biaya atau kredit saat posisi dibiarkan terbuka melewati malam: dari mana asalnya, cara menghitung, dan triple swap hari Rabu.",
    "The charge or credit for holding a position overnight: where it comes from, how it's worked out, and Wednesday's triple swap.",
  ),
  material: ["Materi Swap"],
  blocks: [
    {
      kind: "p",
      text: tx(
        "Swap punya dua arti yang sering tertukar. Di platform trading forex, swap adalah biaya atau kredit karena posisi dibiarkan terbuka melewati malam. Pelajaran ini fokus pada arti itu.",
        "Swap has two meanings that often get mixed up. On a forex trading platform, a swap is a charge or credit for holding a position open overnight. This lesson focuses on that meaning.",
      ),
    },
    {
      kind: "points",
      title: tx("Inti materi", "Key points"),
      items: [
        tx("Swap di akun forex muncul dari selisih suku bunga dua mata uang. Nilainya bisa positif atau negatif.", "A swap in a forex account comes from the interest-rate gap between two currencies. It can be positive or negative."),
        tx("Day trader yang menutup posisi sebelum jam rollover tidak terkena swap.", "A day trader who closes before the rollover pays no swap."),
        tx("Posisi yang ditahan melewati rollover hari Rabu umumnya terkena swap tiga kali lipat.", "A position held through Wednesday's rollover usually pays three times the swap."),
      ],
    },
    { kind: "heading", text: tx("Swap di trading forex", "Swap in forex trading") },
    {
      kind: "p",
      text: tx(
        "Setiap pair terdiri dari dua mata uang dengan suku bunga berbeda. Saat posisi melewati jam rollover, umumnya pukul 17.00 waktu New York, broker membebankan atau mengkreditkan swap.",
        "Every pair is made of two currencies with different interest rates. When a position passes the rollover, usually 17:00 New York time, the broker charges or credits a swap.",
      ),
    },
    {
      kind: "points",
      items: [
        tx("Membeli mata uang berbunga lebih tinggi dapat menghasilkan swap positif.", "Buying the higher-yielding currency can earn a positive swap."),
        tx("Membeli mata uang berbunga lebih rendah umumnya menghasilkan swap negatif.", "Buying the lower-yielding currency usually costs a negative swap."),
        tx("Markup broker bisa membuat swap yang seharusnya positif menjadi negatif [3].", "A broker's markup can turn a swap that should be positive into a negative one [3]."),
      ],
    },
    {
      kind: "calc",
      title: tx("Contoh perhitungan dari Pepperstone [4]", "A worked example from Pepperstone [4]"),
      lines: [
        tx("1 lot EURUSD (100.000 unit), harga 1,1290", "1 lot EURUSD (100,000 units), price 1.1290"),
        tx("Swap long −11,49 poin, swap short +7,02 poin; 1 poin = 0,00001", "Long swap −11.49 points, short swap +7.02 points; 1 point = 0.00001"),
        tx("Swap = (0,00001 ÷ 1,1290) × (100.000 × tarif swap)", "Swap = (0.00001 ÷ 1.1290) × (100,000 × swap rate)"),
      ],
    },
    {
      kind: "table",
      head: [tx("Posisi", "Position"), tx("1 malam", "1 night"), tx("Triple swap (3×)", "Triple swap (3×)")],
      rows: [
        [tx("Long 1 lot", "Long 1 lot"), tx("−€10,18", "−€10.18"), tx("−€30,53", "−€30.53")],
        [tx("Short 1 lot", "Short 1 lot"), tx("+€6,22", "+€6.22"), tx("+€18,65", "+€18.65")],
      ],
      note: tx(
        "Tarif swap berubah dari waktu ke waktu dan berbeda di tiap broker. Selalu cek spesifikasi instrumen di platform.",
        "Swap rates change over time and differ between brokers. Always check the instrument's specification on the platform.",
      ),
    },
    { kind: "heading", text: tx("Triple swap hari Rabu", "Wednesday's triple swap") },
    {
      kind: "p",
      text: tx(
        "Transaksi forex spot umumnya selesai dua hari kerja kemudian. Posisi yang ditahan melewati rollover hari Rabu menggeser penyelesaian dari Jumat ke Senin, sehingga swap akhir pekan ikut dihitung dan totalnya tiga kali lipat. Sebagian broker atau instrumen memakai hari lain, misalnya Jumat [5].",
        "A spot forex trade usually settles two business days later. A position held through Wednesday's rollover moves settlement from Friday to Monday, so the weekend's swap is counted too and the total is three times. Some brokers or instruments use another day, Friday for example [5].",
      ),
    },
    { kind: "heading", text: tx("Artinya untuk trader", "What it means for a trader") },
    {
      kind: "points",
      items: [
        tx("Day trading: tutup posisi sebelum rollover, maka tidak ada swap.", "Day trading: close before the rollover and there's no swap."),
        tx("Swing trading: masukkan swap ke hitungan biaya, terutama jika posisi ditahan melewati Rabu.", "Swing trading: count the swap as a cost, especially when holding through Wednesday."),
        tx(
          "Carry trade: strategi mengejar swap positif. Risikonya, pergerakan harga bisa jauh lebih besar daripada swap yang diterima.",
          "Carry trade: a strategy chasing a positive swap. The risk is that price moves can be far bigger than the swap received.",
        ),
      ],
    },
    {
      kind: "callout",
      tone: "note",
      title: tx("Di Akun Demo TRY-REX", "In the TRY-REX Demo Account"),
      text: tx(
        "Akun Demo ikut membukukan swap untuk posisi yang melewati pergantian hari, sebagai perkiraan biaya. Angkanya bukan tarif broker mana pun.",
        "The Demo Account also books a swap for positions held past the change of day, as an estimated cost. The figure isn't any broker's rate.",
      ),
    },
    { kind: "heading", text: tx("Arti lain: swap sebagai kontrak derivatif", "The other meaning: swap as a derivative contract") },
    {
      kind: "p",
      text: tx(
        "Di pasar keuangan, swap adalah kesepakatan dua pihak untuk saling menukar arus kas selama jangka waktu tertentu, umumnya dibuat langsung antar pihak (OTC) dengan risiko pihak lawan gagal bayar. Bentuk yang paling umum adalah swap suku bunga: bunga tetap ditukar dengan bunga mengambang. Ada juga swap mata uang, swap komoditas, credit default swap (CDS), total return swap, dan debt-equity swap. Penggunanya bank, perusahaan, dan investor institusi untuk hedging, pembiayaan, atau spekulasi, jadi trader ritel jarang memakainya langsung. Nilai nosional swap suku bunga mencapai sekitar US$545 triliun pada akhir 2025 [1]; itu angka dasar perhitungan, bukan uang yang benar-benar berpindah tangan.",
        "In financial markets, a swap is an agreement between two parties to exchange cash flows over a set period, usually made directly between them (OTC), with the risk that the other side fails to pay. The most common form is the interest rate swap: a fixed rate exchanged for a floating one. There are also currency swaps, commodity swaps, credit default swaps (CDS), total return swaps and debt-equity swaps. Banks, companies and institutional investors use them for hedging, financing or speculation, so retail traders rarely use them directly. The notional value of interest rate swaps was about US$545 trillion at the end of 2025 [1]; that's the base figure for the calculations, not money that actually changes hands.",
      ),
    },
    {
      kind: "case",
      items: [
        {
          scenario: tx(
            "Kamu membuka posisi EURUSD pagi hari dan menutupnya pukul 22.00 WIB di hari yang sama. Apakah kamu kena swap?",
            "You open a EURUSD position in the morning and close it at 22:00 WIB the same day. Do you pay a swap?",
          ),
          options: [
            tx("Ya, swap dihitung setiap jam", "Yes, swap is charged every hour"),
            tx("Tidak, karena posisi ditutup sebelum rollover", "No, because the position closed before the rollover"),
            tx("Ya, tiga kali lipat", "Yes, three times over"),
          ],
          answer: 1,
          explain: tx(
            "Swap hanya dihitung saat posisi melewati jam rollover, umumnya pukul 17.00 New York (dini hari WIB). Posisi yang sudah ditutup sebelumnya tidak terkena swap.",
            "Swap is only charged when a position passes the rollover, usually 17:00 New York (early morning WIB). A position closed before that pays none.",
          ),
        },
        {
          scenario: tx(
            "Kamu menahan posisi dari Selasa sampai Kamis. Swap malam mana yang paling besar?",
            "You hold a position from Tuesday to Thursday. Which night's swap is the largest?",
          ),
          options: [tx("Selasa malam", "Tuesday night"), tx("Rabu malam", "Wednesday night"), tx("Semua sama", "They're all the same")],
          answer: 1,
          explain: tx(
            "Rollover hari Rabu menggeser penyelesaian dari Jumat ke Senin, sehingga swap akhir pekan ikut dihitung: tiga kali lipat. Sebagian broker memakai hari lain, jadi cek spesifikasinya.",
            "Wednesday's rollover moves settlement from Friday to Monday, so the weekend is counted too: three times over. Some brokers use another day, so check the specification.",
          ),
        },
        {
          scenario: tx(
            "Kamu membeli mata uang yang suku bunganya lebih tinggi, tetapi swap di platform tetap negatif. Penjelasan yang paling mungkin?",
            "You bought the higher-yielding currency, yet the platform's swap is still negative. The most likely explanation?",
          ),
          options: [
            tx("Platform salah hitung", "The platform miscalculated"),
            tx("Markup broker membuat swap positif menjadi negatif", "The broker's markup turned a positive swap negative"),
            tx("Swap selalu negatif", "Swaps are always negative"),
          ],
          answer: 1,
          explain: tx(
            "Selisih suku bunga menentukan arah dasarnya, tetapi broker menambahkan markup. Markup itu bisa membuat swap yang seharusnya positif menjadi negatif [3].",
            "The rate gap sets the basic direction, but the broker adds a markup. That markup can turn a swap that should be positive into a negative one [3].",
          ),
        },
      ],
    },
  ],
  sources: [
    { title: "Key Trends in the Size and Composition of OTC Derivatives Markets in the Second Half of 2025 (data BIS)", publisher: "ISDA", url: "https://www.isda.org/a/rGkiE/Key-Trends-in-the-Size-and-Composition-of-OTC-Derivatives-Markets-in-the-Second-Half-of-2025.pdf" },
    { title: "Swap", publisher: "Corporate Finance Institute", url: "https://corporatefinanceinstitute.com/resources/derivatives/swap/" },
    { title: "Forex Swap Rates", publisher: "WallStreetMojo", url: "https://www.wallstreetmojo.com/forex-swap-rates/" },
    { title: "What Are Swaps in Forex", publisher: "Pepperstone", url: "https://pepperstone.com/en-ae/learn-to-trade/trading-guides/what-are-swaps-how-to-calculate-swaps/" },
    { title: "What are Swaps and how are they calculated", publisher: "Finpoints", url: "https://finpoints.freshdesk.com/en/support/solutions/articles/203000055026-what-are-swaps-and-how-are-they-calculated-" },
  ],
  sourcesNote: tx("Bacaan lanjutan (tidak dipakai sebagai sumber): Investopedia, Swap.", "Further reading (not used as a source): Investopedia, Swap."),
}
