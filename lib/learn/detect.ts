// Detection rules for Belajar 101's real chart examples, taken from the
// "Sumber dan metode" sections of the Data Learn 101 handouts. Pure and
// self-contained (no imports): scripts/build-learn-examples.mjs runs it with
// Node over "Data for Trading game", and vitest tests it. Where a handout
// doesn't print a threshold, the value chosen here is named in a comment.
// Only plain, erasable TypeScript, so Node can run it without a build step.

export type Bar = { t: number; o: number; h: number; l: number; c: number }
export type Txt = { id: string; en: string }
export type Dir = 1 | -1

const HOUR = 3600

// ─── Data ────────────────────────────────────────────────────────────────

/**
 * An MT export ("YYYY-MM-DD,HH:MM,o,h,l,c,volume,spread", newest first) on
 * the fixed GMT+2 clock the handouts name, as bars oldest first with `t` in
 * real UTC seconds.
 */
export function parseCsv(text: string): Bar[] {
  const out: Bar[] = []
  for (const line of text.split(/\r?\n/)) {
    const f = line.split(",")
    if (f.length < 6) continue
    const [y, mo, d] = f[0].split("-").map(Number)
    const [hh, mm] = f[1].split(":").map(Number)
    const t = Date.UTC(y, mo - 1, d, hh, mm) / 1000 - 2 * HOUR
    const [o, h, l, c] = f.slice(2, 6).map(Number)
    if ([t, o, h, l, c].every(Number.isFinite)) out.push({ t, o, h, l, c })
  }
  return out.sort((a, b) => a.t - b.t)
}

const nyCache = new Map<number, number>()
const nyParts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric" })
/** New York's UTC offset in seconds at real time `t` (−5 h or −4 h). */
export function nyOffset(t: number): number {
  const key = Math.floor(t / HOUR)
  const hit = nyCache.get(key)
  if (hit !== undefined) return hit
  const p = Object.fromEntries(nyParts.formatToParts(new Date(key * HOUR * 1000)).map((x) => [x.type, x.value]))
  const local = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), Number(p.hour)) / 1000
  const off = local - key * HOUR
  nyCache.set(key, off)
  return off
}

/**
 * H4 candles from H1, with the trading day starting at 17:00 New York (the
 * handouts' rule), so each day has six H4 candles whatever the season.
 */
export function toH4(h1: Bar[]): Bar[] {
  const out: Bar[] = []
  let key = NaN
  for (const b of h1) {
    const off = nyOffset(b.t)
    const sinceOpen = b.t + off - 17 * HOUR
    const bucket = Math.floor(sinceOpen / (4 * HOUR)) * 4 * HOUR + 17 * HOUR - off
    if (bucket !== key) {
      out.push({ ...b, t: bucket })
      key = bucket
    } else {
      const cur = out[out.length - 1]
      cur.h = Math.max(cur.h, b.h)
      cur.l = Math.min(cur.l, b.l)
      cur.c = b.c
    }
  }
  return out
}

/** D1 candles from H1, days starting at 17:00 New York. */
export function toD1(h1: Bar[]): Bar[] {
  const out: Bar[] = []
  let key = NaN
  for (const b of h1) {
    const off = nyOffset(b.t)
    const day = Math.floor((b.t + off - 17 * HOUR) / 86_400)
    if (day !== key) {
      out.push({ ...b })
      key = day
    } else {
      const cur = out[out.length - 1]
      cur.h = Math.max(cur.h, b.h)
      cur.l = Math.min(cur.l, b.l)
      cur.c = b.c
    }
  }
  return out
}

export const pipOf = (pair: string) => (pair.endsWith("JPY") ? 0.01 : 0.0001)
export const digitsOf = (pair: string) => (pair.endsWith("JPY") ? 3 : 5)
const pips = (pair: string, d: number) => Math.round(Math.abs(d) / pipOf(pair))

// ─── Indicators ──────────────────────────────────────────────────────────

export type Series = (number | null)[]

export function sma(v: number[], n: number): Series {
  let sum = 0
  return v.map((x, i) => {
    sum += x
    if (i >= n) sum -= v[i - n]
    return i >= n - 1 ? sum / n : null
  })
}

/** EMA seeded with the SMA of the first `n` values (TradingView's ta.ema). Nulls in `v` are skipped until values start. */
export function ema(v: Series, n: number): Series {
  const out: Series = []
  const a = 2 / (n + 1)
  let seen = 0
  let sum = 0
  let cur: number | null = null
  for (const x of v) {
    if (x === null) {
      out.push(null)
      continue
    }
    seen++
    if (cur === null) {
      sum += x
      if (seen === n) cur = sum / n
    } else cur = a * x + (1 - a) * cur
    out.push(cur)
  }
  return out
}

/** Wilder's RSI. */
export function rsi(c: number[], n = 14): Series {
  const out: Series = [null]
  let g = 0
  let l = 0
  for (let i = 1; i < c.length; i++) {
    const d = c[i] - c[i - 1]
    const up = d > 0 ? d : 0
    const dn = d < 0 ? -d : 0
    if (i <= n) {
      g += up
      l += dn
      if (i === n) {
        g /= n
        l /= n
        out.push(l === 0 ? 100 : 100 - 100 / (1 + g / l))
      } else out.push(null)
    } else {
      g = (g * (n - 1) + up) / n
      l = (l * (n - 1) + dn) / n
      out.push(l === 0 ? 100 : 100 - 100 / (1 + g / l))
    }
  }
  return out
}

/** MACD 12/26/9 with an EMA signal line, as the MACD handout uses. */
export function macd(c: number[]) {
  const f = ema(c, 12)
  const s = ema(c, 26)
  const line: Series = c.map((_, i) => (f[i] === null || s[i] === null ? null : (f[i] as number) - (s[i] as number)))
  const signal = ema(line, 9)
  const hist: Series = line.map((m, i) => (m === null || signal[i] === null ? null : m - (signal[i] as number)))
  return { line, signal, hist }
}

/** "Rata-rata rentang 14 candle": the mean high–low of the last 14 candles. */
export function avgRange(b: Bar[], n = 14): Series {
  return sma(b.map((x) => x.h - x.l), n)
}

/** Wilder's ATR. */
export function atr(b: Bar[], n = 14): Series {
  const out: Series = []
  let v: number | null = null
  let sum = 0
  b.forEach((x, i) => {
    const tr = i === 0 ? x.h - x.l : Math.max(x.h - x.l, Math.abs(x.h - b[i - 1].c), Math.abs(x.l - b[i - 1].c))
    if (i < n) {
      sum += tr
      if (i === n - 1) v = sum / n
    } else v = ((v as number) * (n - 1) + tr) / n
    out.push(v)
  })
  return out
}

/** Fractal swing points: a high above the `n` candles either side (a low below). */
export type Pivot = { i: number; p: number; kind: "H" | "L" }
export function fractals(b: Bar[], n: number): Pivot[] {
  const out: Pivot[] = []
  for (let i = n; i < b.length - n; i++) {
    let hi = true
    let lo = true
    for (let k = i - n; k <= i + n && (hi || lo); k++) {
      if (k === i) continue
      if (b[k].h >= b[i].h) hi = false
      if (b[k].l <= b[i].l) lo = false
    }
    if (hi) out.push({ i, p: b[i].h, kind: "H" })
    if (lo) out.push({ i, p: b[i].l, kind: "L" })
  }
  return out
}

/** Pivots alternating high, low, high…: of two in a row of one kind, the more extreme stays. */
export function zigzag(piv: Pivot[]): Pivot[] {
  const out: Pivot[] = []
  for (const p of piv) {
    const last = out[out.length - 1]
    if (!last || last.kind !== p.kind) out.push(p)
    else if ((p.kind === "H" && p.p > last.p) || (p.kind === "L" && p.p < last.p)) out[out.length - 1] = p
  }
  return out
}

// ─── Formatting for captions ─────────────────────────────────────────────

const MONTHS = {
  id: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
}
/** "26 Mei 2025" on the data's GMT+2 server clock, as the handouts date their examples. */
export function dateOf(t: number, lang: "id" | "en", year = true): string {
  const d = new Date((t + 2 * HOUR) * 1000)
  return `${d.getUTCDate()} ${MONTHS[lang][d.getUTCMonth()]}${year ? ` ${d.getUTCFullYear()}` : ""}`
}
/** A price at pip precision (4 decimals, 2 for yen pairs), with a decimal comma in Indonesian. */
export function priceText(pair: string, p: number, lang: "id" | "en"): string {
  const s = p.toFixed(pair.endsWith("JPY") ? 2 : 4)
  return lang === "id" ? s.replace(".", ",") : s
}
const num = (v: number, dec: number, lang: "id" | "en") => (lang === "id" ? v.toFixed(dec).replace(".", ",") : v.toFixed(dec))
const pipWord = (n: number, lang: "id" | "en") => (lang === "id" ? `${n} pip` : `${n} ${n === 1 ? "pip" : "pips"}`)
const candleWord = (n: number) => (n === 1 ? "candle" : "candles")

// ─── The example a lesson draws ──────────────────────────────────────────

/** One real chart: a window of candles and overlays placed by index and price, never by pixel. */
export type ChartEx = {
  id: string
  pair: string
  tf: "H1" | "H4" | "D1"
  digits: number
  /** How the time axis is labelled: hours in WIB (H1 event charts) or dates. */
  axis: "wib" | "date"
  /** [t, o, h, l, c] per candle, oldest first; t in real UTC seconds. */
  bars: [number, number, number, number, number][]
  highlight?: [number, number]
  hlines?: { price: number; kind: "close" | "stop" | "target" | "level" | "open"; from?: number; to?: number; label?: Txt }[]
  segments?: { i1: number; p1: number; i2: number; p2: number; kind: "pattern" | "swing" }[]
  points?: { i: number; p: number; kind: "ring" | "down" | "up" | "buy" | "sell" | "loss" | "win"; label?: string }[]
  zones?: { i1: number; i2: number; top: number; bottom: number; kind: "demand" | "supply" }[]
  lines?: { id: "ema20" | "ema50"; values: Series }[]
  sub?: { kind: "rsi"; values: Series; marks?: { i: number; v: number }[] } | { kind: "macd"; line: Series; signal: Series; hist: Series }
  outcome: "success" | "fail" | "neutral"
  title: Txt
  caption: Txt
  /** The handout's own example (same pair, date and numbers) was found and is the one shown. */
  fromHandout: boolean
}

const pack = (b: Bar[]) => b.map((x) => [x.t, x.o, x.h, x.l, x.c] as [number, number, number, number, number])
const slice = <T,>(s: T[], from: number, to: number) => s.slice(from, to + 1)
const outcomeWord = (ok: boolean | null, lang: "id" | "en") => (ok === null ? "" : ok ? (lang === "id" ? "Berhasil" : "Worked") : lang === "id" ? "Gagal" : "Failed")
export function exTitle(ok: boolean | null, pair: string, tf: string, t: number, prefix?: Txt): Txt {
  const make = (lang: "id" | "en") => {
    const head = prefix ? prefix[lang] : outcomeWord(ok, lang)
    return `${head ? `${head} · ` : ""}${pair} ${tf}, ${dateOf(t, lang)}`
  }
  return { id: make("id"), en: make("en") }
}

// ─── Candlestick patterns (Materi Pola Candlestick per Pola) ─────────────

export const CANDLE_PATTERNS = [
  "hammer",
  "inverted-hammer",
  "hanging-man",
  "shooting-star",
  "doji",
  "dragonfly-doji",
  "gravestone-doji",
  "marubozu",
  "bullish-engulfing",
  "bearish-engulfing",
  "bullish-harami",
  "bearish-harami",
  "tweezer-bottom",
  "tweezer-top",
  "morning-star",
  "evening-star",
  "three-white-soldiers",
  "three-black-crows",
] as const
export type CandlePattern = (typeof CANDLE_PATTERNS)[number]

const body = (x: Bar) => Math.abs(x.c - x.o)
const range = (x: Bar) => x.h - x.l
const upper = (x: Bar) => x.h - Math.max(x.o, x.c)
const lower = (x: Bar) => Math.min(x.o, x.c) - x.l
const green = (x: Bar) => x.c > x.o
const red = (x: Bar) => x.c < x.o

/** "Tren sebelum pola": the close against the 20-candle average and the close 10 candles earlier. */
export function trendAt(b: Bar[], s20: Series, k: number): Dir | 0 {
  if (k < 10 || s20[k] === null) return 0
  const c = b[k].c
  if (c > (s20[k] as number) && c > b[k - 10].c) return 1
  if (c < (s20[k] as number) && c < b[k - 10].c) return -1
  return 0
}

export type CandleHit = { pattern: CandlePattern; dir: Dir | 0; from: number; to: number }

/**
 * Every pattern ending on candle `i`. Rules from the handout: hammer family
 * ekor ≥ 2× badan and the opposite wick ≤ 10% of the range; doji badan ≤ 5%
 * of the range; marubozu badan ≥ 95%; harami second body ≤ 60% of the first;
 * tweezer ends within 5% of the average range. Doji, marubozu, soldiers and
 * crows have no trend condition. Not printed in the handout, chosen here:
 * a hammer-family body is more than a doji's (> 5% of the range), a "big"
 * candle in stars, soldiers and crows has a body ≥ 0.6× the average range,
 * a star's middle body is ≤ 30% of the first, and tweezers pair a red and a
 * green candle.
 */
export function candleHits(b: Bar[], i: number, ar: Series, s20: Series): CandleHit[] {
  const out: CandleHit[] = []
  const x = b[i]
  const r = range(x)
  const avg = ar[i]
  if (r <= 0 || avg === null) return out
  const add = (pattern: CandlePattern, dir: Dir | 0, n: number) => out.push({ pattern, dir, from: i - n + 1, to: i })
  const trendBefore = (n: number) => trendAt(b, s20, i - n)
  const doji = body(x) <= 0.05 * r
  // One candle
  if (!doji && lower(x) >= 2 * body(x) && upper(x) <= 0.1 * r) {
    const tr = trendBefore(1)
    if (tr === -1) add("hammer", 1, 1)
    if (tr === 1) add("hanging-man", -1, 1)
  }
  if (!doji && upper(x) >= 2 * body(x) && lower(x) <= 0.1 * r) {
    const tr = trendBefore(1)
    if (tr === -1) add("inverted-hammer", 1, 1)
    if (tr === 1) add("shooting-star", -1, 1)
  }
  if (doji) {
    add("doji", 0, 1)
    if (upper(x) <= 0.1 * r && trendBefore(1) === -1) add("dragonfly-doji", 1, 1)
    if (lower(x) <= 0.1 * r && trendBefore(1) === 1) add("gravestone-doji", -1, 1)
  }
  if (body(x) >= 0.95 * r) add("marubozu", green(x) ? 1 : -1, 1)
  // Two candles
  if (i >= 1) {
    const p = b[i - 1]
    const lo = Math.min(x.o, x.c)
    const hi = Math.max(x.o, x.c)
    const plo = Math.min(p.o, p.c)
    const phi = Math.max(p.o, p.c)
    const tr = trendBefore(2)
    if (red(p) && green(x) && lo <= plo && hi >= phi && body(x) > body(p) && tr === -1) add("bullish-engulfing", 1, 2)
    if (green(p) && red(x) && lo <= plo && hi >= phi && body(x) > body(p) && tr === 1) add("bearish-engulfing", -1, 2)
    if (red(p) && green(x) && body(x) <= 0.6 * body(p) && lo >= plo && hi <= phi && tr === -1) add("bullish-harami", 1, 2)
    if (green(p) && red(x) && body(x) <= 0.6 * body(p) && lo >= plo && hi <= phi && tr === 1) add("bearish-harami", -1, 2)
    if (red(p) && green(x) && Math.abs(p.l - x.l) <= 0.05 * avg && tr === -1) add("tweezer-bottom", 1, 2)
    if (green(p) && red(x) && Math.abs(p.h - x.h) <= 0.05 * avg && tr === 1) add("tweezer-top", -1, 2)
  }
  // Three candles
  if (i >= 2) {
    const a = b[i - 2]
    const m = b[i - 1]
    const big = (y: Bar) => body(y) >= 0.6 * avg
    const tr = trendBefore(3)
    if (red(a) && big(a) && body(m) <= 0.3 * body(a) && green(x) && big(x) && x.c > (a.o + a.c) / 2 && tr === -1) add("morning-star", 1, 3)
    if (green(a) && big(a) && body(m) <= 0.3 * body(a) && red(x) && big(x) && x.c < (a.o + a.c) / 2 && tr === 1) add("evening-star", -1, 3)
    const three = [a, m, x]
    if (three.every((y) => green(y) && big(y)) && m.c > a.c && x.c > m.c && m.o >= a.o && m.o <= a.c && x.o >= m.o && x.o <= m.c) add("three-white-soldiers", 1, 3)
    if (three.every((y) => red(y) && big(y)) && m.c < a.c && x.c < m.c && m.o <= a.o && m.o >= a.c && x.o <= m.o && x.o >= m.c) add("three-black-crows", -1, 3)
  }
  return out
}

/** What happened after a candlestick pattern: the handout's 10-candle test and the stop at the pattern's end. */
export type CandleFound = CandleHit & {
  pair: string
  /** Close 10 candles later minus the pattern's close, in price. */
  move: number
  slDist: number
  /** First candle (1–10) that touched the stop, or null. */
  touched: number | null
  t: number
}

export function candleOutcome(pair: string, b: Bar[], hit: CandleHit): CandleFound | null {
  const i = hit.to
  if (i + 10 >= b.length) return null
  const pat = b.slice(hit.from, hit.to + 1)
  const entry = b[i].c
  const bull = hit.dir !== -1
  const stop = bull ? Math.min(...pat.map((x) => x.l)) : Math.max(...pat.map((x) => x.h))
  let touched: number | null = null
  for (let k = 1; k <= 10; k++) {
    if (bull ? b[i + k].l <= stop : b[i + k].h >= stop) {
      touched = k
      break
    }
  }
  return { ...hit, pair, move: b[i + 10].c - entry, slDist: Math.abs(entry - stop), touched, t: b[i].t }
}

export const candleSucceeded = (f: CandleFound) => (f.dir === 0 ? null : f.dir * f.move > 0)

/** Caption in the handout's words: "Berhasil, USDCAD: dalam 10 candle harga naik 91 pip. Batas stop loss berjarak 28 pip dan tidak tersentuh." */
export function candleCaption(f: CandleFound): Txt {
  const up = f.move > 0
  const mv = pips(f.pair, f.move)
  const sl = pips(f.pair, f.slDist)
  if (f.dir === 0) {
    return {
      id: `${f.pair}: 10 candle setelah doji, harga ${up ? "naik" : "turun"} ${mv} pip.`,
      en: `${f.pair}: 10 candles after the doji, price ${up ? "rose" : "fell"} ${pipWord(mv, "en")}.`,
    }
  }
  const ok = candleSucceeded(f)
  const tId = f.touched === null ? "tidak tersentuh" : `tersentuh di candle ke-${f.touched}`
  const tEn = f.touched === null ? "wasn't touched" : `was touched on candle ${f.touched}`
  return {
    id: `${ok ? "Berhasil" : "Gagal"}, ${f.pair}: dalam 10 candle harga ${up ? "naik" : "turun"} ${mv} pip. Batas stop loss berjarak ${sl} pip dan ${tId}.`,
    en: `${ok ? "Worked" : "Failed"}, ${f.pair}: within 10 candles price ${up ? "rose" : "fell"} ${pipWord(mv, "en")}. The stop-loss limit was ${pipWord(sl, "en")} away and ${tEn}.`,
  }
}

/** The chart for a candlestick example: 20 candles before the pattern, the 10-candle test and 2 more. */
export function candleChart(id: string, b: Bar[], f: CandleFound): ChartEx {
  const from = Math.max(0, f.from - 20)
  const to = Math.min(b.length - 1, f.to + 12)
  const bull = f.dir !== -1
  const ok = candleSucceeded(f)
  return {
    id,
    pair: f.pair,
    tf: "H4",
    digits: digitsOf(f.pair),
    axis: "date",
    bars: pack(slice(b, from, to)),
    highlight: [f.from - from, f.to - from],
    hlines: [
      { price: b[f.to].c, kind: "close", from: f.to - from },
      ...(f.dir === 0 ? [] : [{ price: bull ? b[f.to].c - f.slDist : b[f.to].c + f.slDist, kind: "stop" as const, from: f.from - from, to: f.to - from + 10 }]),
    ],
    outcome: ok === null ? "neutral" : ok ? "success" : "fail",
    title: exTitle(ok, f.pair, "H4", f.t),
    caption: candleCaption(f),
    fromHandout: false,
  }
}

// ─── A trade from a signal: target or stop first ─────────────────────────

export type Race = { hit: "target" | "stop" | null; k: number; mfe: number }
/**
 * From the close of candle `i`, which comes first: `target` or `stop`. A
 * candle that touches both counts as the stop (every handout's rule). `mfe`
 * is the furthest move in the trade's favour before the stop, in price.
 */
export function race(b: Bar[], i: number, dir: Dir, target: number, stop: number, max = 600): Race {
  const entry = b[i].c
  let mfe = 0
  for (let k = 1; k <= max && i + k < b.length; k++) {
    const x = b[i + k]
    const hitStop = dir === 1 ? x.l <= stop : x.h >= stop
    const hitTarget = dir === 1 ? x.h >= target : x.l <= target
    if (hitStop) return { hit: "stop", k, mfe }
    mfe = Math.max(mfe, dir === 1 ? x.h - entry : entry - x.l)
    if (hitTarget) return { hit: "target", k, mfe }
  }
  return { hit: null, k: max, mfe }
}

// ─── Chart patterns (Materi Chart Pattern per Pola) ──────────────────────

export const CHART_PATTERNS = [
  "double-top",
  "double-bottom",
  "head-and-shoulders",
  "inverse-head-and-shoulders",
  "rising-wedge",
  "falling-wedge",
  "bull-flag",
  "bear-flag",
  "ascending-triangle",
  "descending-triangle",
  "symmetrical-triangle",
  "rectangle",
] as const
export type ChartPattern = (typeof CHART_PATTERNS)[number]

type Line = { i1: number; p1: number; i2: number; p2: number }
const at = (ln: Line, i: number) => ln.p1 + ((ln.p2 - ln.p1) / (ln.i2 - ln.i1 || 1)) * (i - ln.i1)

export type PatternFound = {
  pattern: ChartPattern
  pair: string
  dir: Dir
  piv: Pivot[]
  /** The line the breakout closes through, and the pattern's other boundary when it has one. */
  line: Line
  other?: Line
  /** The breakout candle, its close is the entry. */
  j: number
  height: number
  target: number
  race: Race
  /** First candle (1–10) after the breakout that closed back across the line, or null. */
  back: number | null
  t: number
}

/**
 * Pattern shapes on zigzag pivots. The handout fixes the shape rules but
 * doesn't print the tolerances; the ones used here: a pattern is at least 3×
 * the average range tall, "level" tops or bottoms are within 15% of its
 * height, a head stands 15% above the higher shoulder, a flag's pole is at
 * least 5× the average range within 12 candles and its flag gives back at
 * most half of it, and the breakout must come within 60 candles (15 for a
 * flag) without price leaving the pattern on the other side first.
 */
export function chartPatterns(pair: string, b: Bar[], ar: Series): PatternFound[] {
  const z = zigzag(fractals(b, 5))
  const out: PatternFound[] = []
  const push = (pattern: ChartPattern, dir: Dir, piv: Pivot[], line: Line, height: number, other: Line | undefined, wait: number, invalid: (j: number) => boolean) => {
    const last = piv[piv.length - 1].i
    for (let j = last + 1; j <= last + wait && j < b.length; j++) {
      if (invalid(j)) return
      const lv = at(line, j)
      if (dir === 1 ? b[j].c > lv : b[j].c < lv) {
        const target = lv + dir * height
        const r = race(b, j, dir, target, b[j].c - dir * height)
        let back: number | null = null
        for (let k = 1; k <= 10 && j + k < b.length; k++) {
          const v = at(line, j + k)
          if (dir === 1 ? b[j + k].c < v : b[j + k].c > v) {
            back = k
            break
          }
        }
        out.push({ pattern, pair, dir, piv, line, other, j, height, target, race: r, back, t: b[j].t })
        return
      }
    }
  }
  for (let k = 0; k + 3 < z.length; k++) {
    const [a, p, q, r] = z.slice(k, k + 4)
    const avg = ar[r.i]
    if (avg === null) continue
    const tall = (h: number) => h >= 3 * avg
    // Double top / bottom: a, top, valley, top (or the mirror)
    if (a.kind === "L") {
      const L0 = a, H1 = p, L1 = q, H2 = r
      const top = Math.max(H1.p, H2.p)
      const h = top - L1.p
      if (tall(h) && Math.abs(H1.p - H2.p) <= 0.15 * h && H1.p - L0.p >= h && H2.i - H1.i >= 6)
        push("double-top", -1, [L0, H1, L1, H2], { i1: L1.i, p1: L1.p, i2: L1.i + 1, p2: L1.p }, h, undefined, 60, (j) => b[j].h > top)
      // Rising wedge: low, high, higher low, higher high, the lows rising faster
      const lo: Line = { i1: L0.i, p1: L0.p, i2: L1.i, p2: L1.p }
      const hi: Line = { i1: H1.i, p1: H1.p, i2: H2.i, p2: H2.p }
      const sLo = (L1.p - L0.p) / (L1.i - L0.i)
      const sHi = (H2.p - H1.p) / (H2.i - H1.i)
      const wide = H1.p - at(lo, H1.i)
      if (sLo > 0 && sHi > 0 && sLo > sHi && tall(wide)) push("rising-wedge", -1, [L0, H1, L1, H2], lo, wide, hi, 40, (j) => b[j].c > at(hi, j))
      // Ascending triangle: flat tops, rising lows
      const hA = top - L0.p
      if (tall(hA) && Math.abs(H1.p - H2.p) <= 0.1 * hA && L1.p > L0.p + 0.2 * hA)
        push("ascending-triangle", 1, [L0, H1, L1, H2], { i1: H1.i, p1: top, i2: H2.i, p2: top }, hA, lo, 60, (j) => b[j].c < at(lo, j))
    } else {
      const H0 = a, L1 = p, H1 = q, L2 = r
      const bot = Math.min(L1.p, L2.p)
      const h = H1.p - bot
      if (tall(h) && Math.abs(L1.p - L2.p) <= 0.15 * h && H0.p - L1.p >= h && L2.i - L1.i >= 6)
        push("double-bottom", 1, [H0, L1, H1, L2], { i1: H1.i, p1: H1.p, i2: H1.i + 1, p2: H1.p }, h, undefined, 60, (j) => b[j].l < bot)
      const hi: Line = { i1: H0.i, p1: H0.p, i2: H1.i, p2: H1.p }
      const lo: Line = { i1: L1.i, p1: L1.p, i2: L2.i, p2: L2.p }
      const sHi = (H1.p - H0.p) / (H1.i - H0.i)
      const sLo = (L2.p - L1.p) / (L2.i - L1.i)
      const wide = at(hi, L1.i) - L1.p
      if (sHi < 0 && sLo < 0 && sHi < sLo && tall(wide)) push("falling-wedge", 1, [H0, L1, H1, L2], hi, wide, lo, 40, (j) => b[j].c < at(lo, j))
      const hD = H0.p - bot
      if (tall(hD) && Math.abs(L1.p - L2.p) <= 0.1 * hD && H1.p < H0.p - 0.2 * hD)
        push("descending-triangle", -1, [H0, L1, H1, L2], { i1: L1.i, p1: bot, i2: L2.i, p2: bot }, hD, hi, 60, (j) => b[j].c > at(hi, j))
      // Symmetrical triangle and rectangle, both ways
      const hS = H0.p - L1.p
      const conv = H1.p < H0.p - 0.2 * hS && L2.p > L1.p + 0.2 * hS
      const flat = Math.abs(H1.p - H0.p) <= 0.1 * hS && Math.abs(L2.p - L1.p) <= 0.1 * hS
      if (tall(hS) && (conv || flat)) {
        const name: ChartPattern = conv ? "symmetrical-triangle" : "rectangle"
        const topL: Line = conv ? hi : { i1: H0.i, p1: Math.max(H0.p, H1.p), i2: H1.i, p2: Math.max(H0.p, H1.p) }
        const botL: Line = conv ? lo : { i1: L1.i, p1: Math.min(L1.p, L2.p), i2: L2.i, p2: Math.min(L1.p, L2.p) }
        const n = out.length
        push(name, 1, [H0, L1, H1, L2], topL, hS, botL, 60, (j) => b[j].c < at(botL, j))
        if (out.length === n) push(name, -1, [H0, L1, H1, L2], botL, hS, topL, 60, (j) => b[j].c > at(topL, j))
      }
    }
    // Head and shoulders over six pivots
    if (k + 5 < z.length) {
      const s = z.slice(k, k + 6)
      if (s[0].kind === "L") {
        const [L0, H1, L1, H2, L2, H3] = s
        const neck: Line = { i1: L1.i, p1: L1.p, i2: L2.i, p2: L2.p }
        const h = H2.p - at(neck, H2.i)
        if (tall(h) && H2.p - Math.max(H1.p, H3.p) >= 0.15 * h && Math.abs(H1.p - H3.p) <= 0.3 * h && Math.abs(L1.p - L2.p) <= 0.3 * h && H1.p - L0.p >= 0.5 * h)
          push("head-and-shoulders", -1, s, neck, h, undefined, 60, (j) => b[j].h > H2.p)
      } else {
        const [H0, L1, H1, L2, H2, L3] = s
        const neck: Line = { i1: H1.i, p1: H1.p, i2: H2.i, p2: H2.p }
        const h = at(neck, L2.i) - L2.p
        if (tall(h) && Math.min(L1.p, L3.p) - L2.p >= 0.15 * h && Math.abs(L1.p - L3.p) <= 0.3 * h && Math.abs(H1.p - H2.p) <= 0.3 * h && H0.p - L1.p >= 0.5 * h)
          push("inverse-head-and-shoulders", 1, s, neck, h, undefined, 60, (j) => b[j].l < L2.p)
      }
    }
    // Flags: a sharp pole, then a small counter-channel
    const [P0, P1, F1, F2] = [a, p, q, r]
    const pole = Math.abs(P1.p - P0.p)
    if (pole >= 5 * avg && P1.i - P0.i <= 12 && F2.i - P1.i <= 25) {
      if (a.kind === "L" && F1.p >= P1.p - 0.5 * pole && F2.p < P1.p)
        push("bull-flag", 1, [P0, P1, F1, F2], { i1: P1.i, p1: P1.p, i2: F2.i, p2: F2.p }, pole, undefined, 15, (j) => b[j].l < F1.p)
      if (a.kind === "H" && F1.p <= P1.p + 0.5 * pole && F2.p > P1.p)
        push("bear-flag", -1, [P0, P1, F1, F2], { i1: P1.i, p1: P1.p, i2: F2.i, p2: F2.p }, pole, undefined, 15, (j) => b[j].h > F1.p)
    }
  }
  return out
}

/** "Berhasil, EURUSD: garis di 1,1703, tinggi pola 103 pip, target 1,1599. Target tercapai setelah 52 candle. …" */
export function patternCaption(b: Bar[], f: PatternFound): Txt {
  const lv = at(f.line, f.j)
  const h = pips(f.pair, f.height)
  if (f.race.hit === "target") {
    const backId = f.back === null ? "Harga tidak kembali melewati garis dalam 10 candle pertama." : `Harga sempat kembali melewati garis di candle ke-${f.back}, lalu tetap lanjut.`
    const backEn = f.back === null ? "Price didn't close back across the line in the first 10 candles." : `Price closed back across the line on candle ${f.back}, then carried on.`
    return {
      id: `Berhasil, ${f.pair}: garis di ${priceText(f.pair, lv, "id")}, tinggi pola ${h} pip, target ${priceText(f.pair, f.target, "id")}. Target tercapai setelah ${f.race.k} candle. ${backId}`,
      en: `Worked, ${f.pair}: line at ${priceText(f.pair, lv, "en")}, pattern height ${pipWord(h, "en")}, target ${priceText(f.pair, f.target, "en")}. The target was reached after ${f.race.k} ${candleWord(f.race.k)}. ${backEn}`,
    }
  }
  const tp = pips(f.pair, f.target - b[f.j].c)
  const m = pips(f.pair, f.race.mfe)
  return {
    id: `Gagal, ${f.pair}: targetnya ${tp} pip dari penutupan candle tembus, tetapi harga paling jauh hanya bergerak ${m} pip ke arah itu, lalu berbalik.`,
    en: `Failed, ${f.pair}: the target was ${pipWord(tp, "en")} from the breakout candle's close, but price only got ${pipWord(m, "en")} that way at most, then turned.`,
  }
}

export function patternChart(id: string, b: Bar[], f: PatternFound): ChartEx {
  const from = Math.max(0, f.piv[0].i - 12)
  const end = Math.min(b.length - 1, f.j + Math.min(f.race.k, 120) + 4, from + 200)
  const sh = (i: number) => i - from
  const seg = (ln: Line, i2: number) => ({ i1: sh(ln.i1), p1: ln.p1, i2: sh(i2), p2: at(ln, i2), kind: "pattern" as const })
  const lineStart = f.pattern === "double-top" || f.pattern === "double-bottom" ? f.piv[1].i : f.line.i1
  const segments = [{ ...seg(f.line, f.j), i1: sh(lineStart), p1: at(f.line, lineStart) }]
  if (f.other) segments.push(seg(f.other, f.j))
  const hs = f.pattern === "head-and-shoulders" || f.pattern === "inverse-head-and-shoulders"
  const rings = f.pattern === "double-top" || f.pattern === "double-bottom"
  const points: NonNullable<ChartEx["points"]> = []
  if (rings) for (const pv of [f.piv[1], f.piv[3]]) points.push({ i: sh(pv.i), p: pv.p, kind: "ring" })
  if (hs) [f.piv[1], f.piv[3], f.piv[5]].forEach((pv, k) => points.push({ i: sh(pv.i), p: pv.p, kind: "ring", label: k === 1 ? "K" : "B" }))
  if (f.pattern === "bull-flag" || f.pattern === "bear-flag") segments.push({ i1: sh(f.piv[0].i), p1: f.piv[0].p, i2: sh(f.piv[1].i), p2: f.piv[1].p, kind: "pattern" })
  points.push({ i: sh(f.j), p: f.dir === 1 ? b[f.j].h : b[f.j].l, kind: f.dir === 1 ? "up" : "down" })
  const ok = f.race.hit === "target"
  return {
    id,
    pair: f.pair,
    tf: "H4",
    digits: digitsOf(f.pair),
    axis: "date",
    bars: pack(slice(b, from, end)),
    segments,
    points,
    hlines: [{ price: f.target, kind: "target", from: sh(f.j), label: { id: "Target", en: "Target" } }],
    outcome: ok ? "success" : "fail",
    title: exTitle(ok, f.pair, "H4", f.t, ok ? { id: "Berhasil", en: "Worked" } : { id: "Gagal", en: "Failed" }),
    caption: patternCaption(b, f),
    fromHandout: false,
  }
}

// ─── Indicator signals: EMA setups, RSI and MACD ─────────────────────────

export type SignalFound = {
  family: "ema" | "rsi" | "macd"
  kind: string
  pair: string
  dir: Dir
  i: number
  entry: number
  target: number
  stop: number
  race: Race
  t: number
  /** What the caption quotes: indicator values, earlier swing points, pips already moved. */
  info: Record<string, number>
}

export const EMA_SETUPS = ["cross-up", "cross-down", "pb20-up", "pb20-down", "pb50-up", "pb50-down"] as const
export const RSI_SIGNALS = ["exit30", "exit70", "x50-up", "x50-down", "pb-up", "pb-down", "fs-up", "fs-down", "div-bull", "div-bear"] as const
export const MACD_SIGNALS = ["cross-up", "cross-down", "zero-up", "zero-down", "hist-neg", "hist-pos", "div-bull", "div-bear"] as const

export type Ind = { c: number[]; ar: Series; e20: Series; e50: Series; r: Series; m: ReturnType<typeof macd> }
export function indicators(b: Bar[]): Ind {
  const c = b.map((x) => x.c)
  return { c, ar: avgRange(b), e20: ema(c, 20), e50: ema(c, 50), r: rsi(c), m: macd(c) }
}
const val = (s: Series, i: number) => (i >= 0 && i < s.length ? s[i] : null)

/**
 * EMA 20/50 setups, the handout's rules: trend up = EMA 20 above EMA 50 and
 * both above their value 5 candles ago; a pullback to EMA 20 needs the 5
 * candles before untouched (10 for EMA 50); stop just past the last 5
 * candles' extreme plus 10% of the average range; target twice the risk.
 */
export function emaSignals(pair: string, b: Bar[], I: Ind): SignalFound[] {
  const out: SignalFound[] = []
  for (let i = 60; i < b.length - 1; i++) {
    const a20 = val(I.e20, i), a50 = val(I.e50, i), p20 = val(I.e20, i - 1), p50 = val(I.e50, i - 1), avg = val(I.ar, i)
    const o20 = val(I.e20, i - 5), o50 = val(I.e50, i - 5)
    if (a20 === null || a50 === null || p20 === null || p50 === null || avg === null || o20 === null || o50 === null) continue
    const x = b[i]
    const up = a20 > a50 && a20 > o20 && a50 > o50
    const dn = a20 < a50 && a20 < o20 && a50 < o50
    const untouched = (s: Series, k: number, below: boolean) =>
      b.slice(i - k, i).every((y, q) => {
        const v = s[i - k + q]
        return v !== null && (below ? y.l > v : y.h < v)
      })
    const kinds: [string, Dir][] = []
    if (p20 <= p50 && a20 > a50) kinds.push(["cross-up", 1])
    if (p20 >= p50 && a20 < a50) kinds.push(["cross-down", -1])
    if (up && x.l <= a20 && x.c > a20 && x.c > x.o && untouched(I.e20, 5, true)) kinds.push(["pb20-up", 1])
    if (dn && x.h >= a20 && x.c < a20 && x.c < x.o && untouched(I.e20, 5, false)) kinds.push(["pb20-down", -1])
    if (up && x.l <= a50 && x.c > a50 && x.c > x.o && untouched(I.e50, 10, true)) kinds.push(["pb50-up", 1])
    if (dn && x.h >= a50 && x.c < a50 && x.c < x.o && untouched(I.e50, 10, false)) kinds.push(["pb50-down", -1])
    for (const [kind, dir] of kinds) {
      const last5 = b.slice(i - 4, i + 1)
      const stop = dir === 1 ? Math.min(...last5.map((y) => y.l)) - 0.1 * avg : Math.max(...last5.map((y) => y.h)) + 0.1 * avg
      const target = x.c + 2 * (x.c - stop)
      out.push({ family: "ema", kind, pair, dir, i, entry: x.c, target, stop, race: race(b, i, dir, target, stop, 300), t: x.t, info: {} })
    }
  }
  return out
}

/** Target and stop each 2× the average range from the signal's close (the RSI and MACD handouts' test). */
function rangeTrade(family: "rsi" | "macd", kind: string, pair: string, b: Bar[], I: Ind, i: number, dir: Dir, info: Record<string, number>): SignalFound | null {
  const avg = val(I.ar, i)
  if (avg === null) return null
  const entry = b[i].c
  const target = entry + dir * 2 * avg
  const stop = entry - dir * 2 * avg
  return { family, kind, pair, dir, i, entry, target, stop, race: race(b, i, dir, target, stop, 300), t: b[i].t, info }
}

/** Divergence on swing points 8 to 60 candles apart, counted 4 candles after the second (both handouts). */
function divergence(b: Bar[], osc: Series, i: number, bull: boolean, firstOk: (v: number) => boolean) {
  const p2 = i - 4
  const isSwing = (k: number) => k >= 3 && k + 3 < b.length && b.slice(k - 3, k + 4).every((y, q) => q === 3 || (bull ? y.l > b[k].l : y.h < b[k].h))
  if (!isSwing(p2)) return null
  for (let p1 = p2 - 8; p1 >= p2 - 60 && p1 >= 3; p1--) {
    if (!isSwing(p1)) continue
    const o1 = osc[p1], o2 = osc[p2]
    if (o1 === null || o2 === null) return null
    const priceOk = bull ? b[p2].l < b[p1].l : b[p2].h > b[p1].h
    const oscOk = bull ? o2 > o1 : o2 < o1
    if (priceOk && oscOk && firstOk(o1)) return { p1, p2, o1, o2 }
    return null
  }
  return null
}

/**
 * RSI 14 signals from the handout: leaving 30/70, crossing 50, pullbacks in
 * a trend (below 45 without touching 35, or above 55 without touching 65),
 * failure swings finished within 40 candles, divergences with the first RSI
 * point under 35 or over 65.
 */
export function rsiSignals(pair: string, b: Bar[], I: Ind): SignalFound[] {
  const out: SignalFound[] = []
  const r = I.r
  const push = (s: SignalFound | null) => {
    if (s) out.push(s)
  }
  const runStart = (i: number, cond: (v: number) => boolean) => {
    let k = i - 1
    while (k > 0 && r[k] !== null && cond(r[k] as number)) k--
    return k + 1
  }
  for (let i = 60; i < b.length - 1; i++) {
    const a = r[i], p = r[i - 1]
    if (a === null || p === null) continue
    const lo = (from: number) => Math.min(...(r.slice(from, i + 1) as number[]))
    const hi = (from: number) => Math.max(...(r.slice(from, i + 1) as number[]))
    if (p < 30 && a >= 30) push(rangeTrade("rsi", "exit30", pair, b, I, i, 1, { from: lo(runStart(i, (v) => v < 30)), to: a }))
    if (p > 70 && a <= 70) push(rangeTrade("rsi", "exit70", pair, b, I, i, -1, { from: hi(runStart(i, (v) => v > 70)), to: a }))
    if (p < 50 && a >= 50) push(rangeTrade("rsi", "x50-up", pair, b, I, i, 1, { from: lo(Math.max(0, i - 10)), to: a }))
    if (p > 50 && a <= 50) push(rangeTrade("rsi", "x50-down", pair, b, I, i, -1, { from: hi(Math.max(0, i - 10)), to: a }))
    const e20 = I.e20[i], e50 = I.e50[i]
    if (e20 !== null && e50 !== null) {
      if (e20 > e50 && p < 45 && a >= 45) {
        const from = runStart(i, (v) => v < 45)
        if (lo(from) >= 35) push(rangeTrade("rsi", "pb-up", pair, b, I, i, 1, { from: lo(from), to: a }))
      }
      if (e20 < e50 && p > 55 && a <= 55) {
        const from = runStart(i, (v) => v > 55)
        if (hi(from) <= 65) push(rangeTrade("rsi", "pb-down", pair, b, I, i, -1, { from: hi(from), to: a }))
      }
    }
    // Failure swings: out of the zone, a swing, a pullback that stays out, then past the swing.
    for (const bull of [true, false]) {
      const zone = bull ? 30 : 70
      const inZone = (v: number) => (bull ? v < zone : v > zone)
      let last = -1
      for (let k = i - 1; k >= Math.max(0, i - 40); k--) {
        const v = r[k]
        if (v !== null && inZone(v)) {
          last = k
          break
        }
      }
      if (last < 0 || last >= i - 2) continue
      const after = r.slice(last + 1, i) as number[]
      const swingAt = bull ? after.indexOf(Math.max(...after)) : after.indexOf(Math.min(...after))
      const swing = after[swingAt]
      const rest = after.slice(swingAt + 1)
      if (rest.length === 0) continue
      const pull = bull ? Math.min(...rest) : Math.max(...rest)
      const stayed = bull ? pull > zone : pull < zone
      const crossed = bull ? p <= swing && a > swing : p >= swing && a < swing
      if (stayed && crossed) push(rangeTrade("rsi", bull ? "fs-up" : "fs-down", pair, b, I, i, bull ? 1 : -1, { swing, pull, to: a }))
    }
    for (const bull of [true, false]) {
      const d = divergence(b, r, i, bull, (v) => (bull ? v < 35 : v > 65))
      if (d) push(rangeTrade("rsi", bull ? "div-bull" : "div-bear", pair, b, I, i, bull ? 1 : -1, { p1: d.p1, p2: d.p2, o1: d.o1, o2: d.o2 }))
    }
  }
  return out
}

/** MACD 12/26/9 signals from the handout; the histogram one follows three lengthening bars. */
export function macdSignals(pair: string, b: Bar[], I: Ind): SignalFound[] {
  const out: SignalFound[] = []
  const { line, signal, hist } = I.m
  const push = (s: SignalFound | null) => {
    if (s) out.push(s)
  }
  const run = (i: number, dir: Dir) => {
    const w = b.slice(Math.max(0, i - 20), i + 1)
    return dir === 1 ? b[i].c - Math.min(...w.map((y) => y.l)) : Math.max(...w.map((y) => y.h)) - b[i].c
  }
  for (let i = 60; i < b.length - 1; i++) {
    const m = line[i], pm = line[i - 1], s = signal[i], ps = signal[i - 1]
    if (m === null || pm === null || s === null || ps === null) continue
    if (pm <= ps && m > s) push(rangeTrade("macd", "cross-up", pair, b, I, i, 1, { run: run(i, 1) }))
    if (pm >= ps && m < s) push(rangeTrade("macd", "cross-down", pair, b, I, i, -1, { run: run(i, -1) }))
    if (pm <= 0 && m > 0) push(rangeTrade("macd", "zero-up", pair, b, I, i, 1, { run: run(i, 1) }))
    if (pm >= 0 && m < 0) push(rangeTrade("macd", "zero-down", pair, b, I, i, -1, { run: run(i, -1) }))
    const h = [hist[i - 3], hist[i - 2], hist[i - 1], hist[i]]
    if (h.every((v) => v !== null)) {
      const [h0, h1, h2, h3] = h as number[]
      if ([h0, h1, h2, h3].every((v) => v < 0) && h0 > h1 && h1 > h2 && h3 > h2) push(rangeTrade("macd", "hist-neg", pair, b, I, i, 1, { run: run(i, 1) }))
      if ([h0, h1, h2, h3].every((v) => v > 0) && h0 < h1 && h1 < h2 && h3 < h2) push(rangeTrade("macd", "hist-pos", pair, b, I, i, -1, { run: run(i, -1) }))
    }
    for (const bull of [true, false]) {
      const d = divergence(b, line, i, bull, () => true)
      if (d) push(rangeTrade("macd", bull ? "div-bull" : "div-bear", pair, b, I, i, bull ? 1 : -1, { p1: d.p1, p2: d.p2, o1: d.o1, o2: d.o2 }))
    }
  }
  return out
}

const signed = (v: number) => (v < 0 ? `−${Math.abs(v)}` : String(v))

/** The handouts' sentences for each signal, in both languages. */
export function signalCaption(b: Bar[], f: SignalFound): Txt {
  const ok = f.race.hit === "target"
  const side = (lang: "id" | "en") => (f.dir === 1 ? (lang === "id" ? "beli" : "buy") : lang === "id" ? "jual" : "sell")
  const head = (lang: "id" | "en") => `${ok ? (lang === "id" ? "Berhasil" : "Worked") : lang === "id" ? "Gagal" : "Failed"}, ${f.pair}:`
  const P = (v: number, lang: "id" | "en") => priceText(f.pair, v, lang)
  if (f.family === "ema") {
    const sl = pips(f.pair, f.entry - f.stop)
    if (ok)
      return {
        id: `${head("id")} ${side("id")} di ${P(f.entry, "id")}, stop loss ${P(f.stop, "id")} (${sl} pip), target ${P(f.target, "id")}. Target tercapai dalam ${f.race.k} candle.`,
        en: `${head("en")} ${side("en")} at ${P(f.entry, "en")}, stop loss ${P(f.stop, "en")} (${pipWord(sl, "en")}), target ${P(f.target, "en")}. The target was reached within ${f.race.k} ${candleWord(f.race.k)}.`,
      }
    const m = pips(f.pair, f.race.mfe)
    return {
      id: `${head("id")} ${side("id")} di ${P(f.entry, "id")}, stop loss ${P(f.stop, "id")} (${sl} pip). Harga hanya ${f.dir === 1 ? "naik" : "turun"} ${m} pip, lalu berbalik dan menyentuh stop loss dalam ${f.race.k} candle.`,
      en: `${head("en")} ${side("en")} at ${P(f.entry, "en")}, stop loss ${P(f.stop, "en")} (${pipWord(sl, "en")}). Price only ${f.dir === 1 ? "rose" : "fell"} ${pipWord(m, "en")}, then turned and hit the stop loss within ${f.race.k} ${candleWord(f.race.k)}.`,
    }
  }
  const dist = pips(f.pair, f.target - f.entry)
  const tail = (lang: "id" | "en") =>
    ok
      ? lang === "id"
        ? `Target ${dist} pip tercapai dalam ${f.race.k} candle.`
        : `The ${dist}-pip target was reached within ${f.race.k} ${candleWord(f.race.k)}.`
      : lang === "id"
        ? `Batas rugi ${dist} pip tersentuh dalam ${f.race.k} candle.`
        : `The ${dist}-pip loss limit was hit within ${f.race.k} ${candleWord(f.race.k)}.`
  if (f.kind.startsWith("div")) {
    const { p1, p2 } = f.info
    const price = (k: number, lang: "id" | "en") => P(f.dir === 1 ? b[k].l : b[k].h, lang)
    const osc = (v: number) => (f.family === "rsi" ? String(Math.round(v)) : signed(Math.round(v / pipOf(f.pair))))
    const name = f.family.toUpperCase()
    const unitId = f.family === "macd" ? " pip" : ""
    const unitEn = f.family === "macd" ? " pips" : ""
    return {
      id: `${head("id")} ${f.dir === 1 ? "lembah" : "puncak"} harga dari ${price(p1, "id")} (${dateOf(b[p1].t, "id", false)}) ke ${price(p2, "id")} (${dateOf(b[p2].t, "id", false)}), sedangkan ${name} ${f.dir === 1 ? "naik" : "turun"} dari ${osc(f.info.o1)} ke ${osc(f.info.o2)}${unitId}. ${tail("id")}`,
      en: `${head("en")} price ${f.dir === 1 ? "lows" : "highs"} went from ${price(p1, "en")} (${dateOf(b[p1].t, "en", false)}) to ${price(p2, "en")} (${dateOf(b[p2].t, "en", false)}), while ${name} ${f.dir === 1 ? "rose" : "fell"} from ${osc(f.info.o1)} to ${osc(f.info.o2)}${unitEn}. ${tail("en")}`,
    }
  }
  if (f.family === "rsi") {
    const R = (v: number) => String(Math.round(v))
    if (f.kind.startsWith("fs")) {
      const [s1, s2] = f.dir === 1 ? ["puncak", "lembah"] : ["lembah", "puncak"]
      const [e1, e2] = f.dir === 1 ? ["peaked at", "dipped to"] : ["dipped to", "peaked at"]
      return {
        id: `${head("id")} RSI ${s1} di ${R(f.info.swing)}, lalu ${s2} di ${R(f.info.pull)}, kemudian ${f.dir === 1 ? "naik" : "turun"} ke ${R(f.info.to)}. Sinyal ${side("id")} di ${P(f.entry, "id")}. ${tail("id")}`,
        en: `${head("en")} RSI ${e1} ${R(f.info.swing)}, then ${e2} ${R(f.info.pull)}, then ${f.dir === 1 ? "rose" : "fell"} to ${R(f.info.to)}. A ${side("en")} signal at ${P(f.entry, "en")}. ${tail("en")}`,
      }
    }
    return {
      id: `${head("id")} RSI ${f.dir === 1 ? "naik" : "turun"} dari ${R(f.info.from)} ke ${R(f.info.to)}, sinyal ${side("id")} di ${P(f.entry, "id")}. ${tail("id")}`,
      en: `${head("en")} RSI ${f.dir === 1 ? "rose" : "fell"} from ${R(f.info.from)} to ${R(f.info.to)}, a ${side("en")} signal at ${P(f.entry, "en")}. ${tail("en")}`,
    }
  }
  if (ok) {
    const run = pips(f.pair, f.info.run)
    return {
      id: `${head("id")} sinyal ${side("id")} muncul di ${P(f.entry, "id")}, setelah harga ${f.dir === 1 ? "naik" : "turun"} ${run} pip dari titik terjauhnya. ${tail("id")}`,
      en: `${head("en")} the ${side("en")} signal came at ${P(f.entry, "en")}, after price had already ${f.dir === 1 ? "risen" : "fallen"} ${pipWord(run, "en")} from its extreme. ${tail("en")}`,
    }
  }
  return {
    id: `${head("id")} sinyal ${side("id")} muncul di ${P(f.entry, "id")}. Harga ${f.dir === 1 ? "turun" : "naik"} ${dist} pip dan menyentuh batas rugi dalam ${f.race.k} candle.`,
    en: `${head("en")} the ${side("en")} signal came at ${P(f.entry, "en")}. Price ${f.dir === 1 ? "fell" : "rose"} ${pipWord(dist, "en")} and hit the loss limit within ${f.race.k} ${candleWord(f.race.k)}.`,
  }
}

export function signalChart(id: string, b: Bar[], I: Ind, f: SignalFound): ChartEx {
  const div = f.kind.startsWith("div")
  const from = Math.max(0, (div ? f.info.p1 : f.i) - 40)
  const to = Math.min(b.length - 1, f.i + Math.min(f.race.k, 60) + 3)
  const sh = (i: number) => i - from
  const ok = f.race.hit === "target"
  const showEma = f.family === "ema" || f.kind.startsWith("pb")
  const ex: ChartEx = {
    id,
    pair: f.pair,
    tf: "H4",
    digits: digitsOf(f.pair),
    axis: "date",
    bars: pack(slice(b, from, to)),
    highlight: [sh(f.i), sh(f.i)],
    hlines: [
      { price: f.entry, kind: "close", from: sh(f.i) },
      { price: f.stop, kind: "stop", from: sh(f.i) },
      { price: f.target, kind: "target", from: sh(f.i), label: { id: "Target", en: "Target" } },
    ],
    outcome: ok ? "success" : "fail",
    title: exTitle(ok, f.pair, "H4", f.t),
    caption: signalCaption(b, f),
    fromHandout: false,
  }
  if (showEma) ex.lines = [{ id: "ema50", values: slice(I.e50, from, to) }, { id: "ema20", values: slice(I.e20, from, to) }]
  if (div) ex.segments = [{ i1: sh(f.info.p1), p1: f.dir === 1 ? b[f.info.p1].l : b[f.info.p1].h, i2: sh(f.info.p2), p2: f.dir === 1 ? b[f.info.p2].l : b[f.info.p2].h, kind: "swing" }]
  if (f.family === "rsi") ex.sub = { kind: "rsi", values: slice(I.r, from, to), marks: div ? [f.info.p1, f.info.p2].map((k) => ({ i: sh(k), v: I.r[k] as number })) : undefined }
  if (f.family === "macd") ex.sub = { kind: "macd", line: slice(I.m.line, from, to), signal: slice(I.m.signal, from, to), hist: slice(I.m.hist, from, to) }
  return ex
}

// ─── Fibonacci (Materi Fibonacci per Level) ──────────────────────────────

export const FIB_RETRACE = [0.236, 0.382, 0.5, 0.618, 0.786] as const
export const FIB_EXTEND = [1.272, 1.618, 2.618] as const

export type FibLeg = {
  pair: string
  dir: Dir
  a: { i: number; p: number }
  b: { i: number; p: number }
  /** Deepest point of the correction, as a share of AB, and where it was. */
  depth: number
  deep: { i: number; p: number }
  /** "B" = price went past B again, "A" = it broke A. */
  end: "B" | "A"
  endI: number
  /** For each level touched: when, and the furthest price got back toward B after it. */
  touch: Record<string, { i: number; bounce: number }>
  ext?: { passI: number; max: number; maxI: number; broke: boolean }
}

/**
 * Swings for Fibonacci, the handout's method: A is a confirmed swing point,
 * B the furthest price since, AB at least 6× the average range; a
 * correction ends when price passes B again or breaks A. After one 30–80%
 * deep that went past B, the extension is followed until price comes back
 * through C (the correction's extreme). A is a 3-candle fractal (not printed
 * in the handout).
 */
export function fibLegs(pair: string, b: Bar[], ar: Series): FibLeg[] {
  const out: FibLeg[] = []
  for (const A of fractals(b, 3)) {
    const dir: Dir = A.kind === "L" ? 1 : -1
    let B = { i: A.i, p: A.p }
    let inCorr = false
    let deep = { i: A.i, p: A.p }
    let touch: FibLeg["touch"] = {}
    const lim = Math.min(b.length - 1, A.i + 400)
    for (let k = A.i + 1; k <= lim; k++) {
      const x = b[k]
      const fav = dir === 1 ? x.h : x.l
      const adv = dir === 1 ? x.l : x.h
      const brokeA = dir === 1 ? x.l < A.p : x.h > A.p
      const avg = ar[k]
      if (!inCorr) {
        if (brokeA) break
        if (dir * (fav - B.p) > 0) B = { i: k, p: fav }
        const AB0 = Math.abs(B.p - A.p)
        if (avg !== null && AB0 >= 6 * avg && k > B.i && dir * (B.p - adv) >= FIB_RETRACE[0] * AB0) {
          inCorr = true
          deep = { i: k, p: adv }
          touch = {}
        }
      }
      if (!inCorr) continue
      const AB = Math.abs(B.p - A.p)
      if (dir * (deep.p - adv) > 0) deep = { i: k, p: adv }
      for (const lv of FIB_RETRACE) {
        const key = String(lv)
        const price = B.p - dir * lv * AB
        if (!touch[key] && dir * (price - adv) >= 0) touch[key] = { i: k, bounce: 0 }
      }
      for (const [key, v] of Object.entries(touch)) {
        const price = B.p - dir * Number(key) * AB
        if (k > v.i) v.bounce = Math.max(v.bounce, dir * (fav - price))
      }
      const depth = Math.abs(B.p - deep.p) / AB
      if (brokeA) {
        out.push({ pair, dir, a: { i: A.i, p: A.p }, b: { ...B }, depth, deep, end: "A", endI: k, touch })
        break
      }
      if (dir * (fav - B.p) > 0) {
        const leg: FibLeg = { pair, dir, a: { i: A.i, p: A.p }, b: { ...B }, depth, deep, end: "B", endI: k, touch }
        if (depth >= 0.3 && depth <= 0.8) {
          let max = fav
          let maxI = k
          let broke = false
          for (let q = k; q <= Math.min(b.length - 1, k + 300); q++) {
            const y = b[q]
            const yf = dir === 1 ? y.h : y.l
            if (dir * (yf - max) > 0) {
              max = yf
              maxI = q
            }
            if (dir === 1 ? y.l < deep.p : y.h > deep.p) {
              broke = true
              break
            }
          }
          leg.ext = { passI: k, max: Math.abs(max - A.p) / AB, maxI, broke }
        }
        out.push(leg)
        inCorr = false
        B = { i: k, p: fav }
      }
    }
  }
  return out
}

const pct = (v: number, lang: "id" | "en") => `${num(v * 100, 1, lang)}%`

export function fibCaption(f: FibLeg, level: number, ext: boolean): Txt {
  const AB = Math.abs(f.b.p - f.a.p)
  const P = (v: number, lang: "id" | "en") => priceText(f.pair, v, lang)
  if (!ext) {
    const price = f.b.p - f.dir * level * AB
    const lvId = `level ${pct(level, "id")} ada di ${P(price, "id")}`
    const lvEn = `the ${pct(level, "en")} level was at ${P(price, "en")}`
    if (f.end === "B") {
      const k = f.endI - f.deep.i
      return {
        id: `Berhasil, ${f.pair}: ${lvId}. Koreksi berhenti di ${P(f.deep.p, "id")} (kedalaman ${pct(f.depth, "id")}), lalu harga melewati B dalam ${k} candle.`,
        en: `Worked, ${f.pair}: ${lvEn}. The correction stopped at ${P(f.deep.p, "en")} (${pct(f.depth, "en")} deep), then price passed B within ${k} ${candleWord(k)}.`,
      }
    }
    const bounce = pips(f.pair, f.touch[String(level)]?.bounce ?? 0)
    return {
      id: `Gagal, ${f.pair}: ${lvId}. Setelah disentuh, harga sempat ${f.dir === 1 ? "naik" : "turun"} paling jauh ${bounce} pip, lalu ${f.dir === 1 ? "turun" : "naik"} sampai menembus A.`,
      en: `Failed, ${f.pair}: ${lvEn}. Once it was touched, price ${f.dir === 1 ? "rose" : "fell"} ${pipWord(bounce, "en")} at most, then ${f.dir === 1 ? "fell" : "rose"} through A.`,
    }
  }
  const e = f.ext as NonNullable<FibLeg["ext"]>
  const price = f.a.p + f.dir * level * AB
  if (e.max >= level) {
    const k = e.maxI - e.passI
    return {
      id: `Berhasil, ${f.pair}: A di ${P(f.a.p, "id")}, B di ${P(f.b.p, "id")}, dan level ${pct(level, "id")} di ${P(price, "id")}. Harga sampai ke titik terjauhnya, ${pct(e.max, "id")}, ${k} candle setelah melewati B.`,
      en: `Worked, ${f.pair}: A at ${P(f.a.p, "en")}, B at ${P(f.b.p, "en")}, and the ${pct(level, "en")} level at ${P(price, "en")}. Price reached its furthest point, ${pct(e.max, "en")}, ${k} ${candleWord(k)} after passing B.`,
    }
  }
  return {
    id: `Gagal, ${f.pair}: level ${pct(level, "id")} ada di ${P(price, "id")}. Harga hanya sampai ${pct(e.max, "id")}, lalu ${f.dir === 1 ? "turun" : "naik"} menembus C.`,
    en: `Failed, ${f.pair}: the ${pct(level, "en")} level was at ${P(price, "en")}. Price only reached ${pct(e.max, "en")}, then went back through C.`,
  }
}

export function fibChart(id: string, b: Bar[], f: FibLeg, level: number, ext: boolean): ChartEx {
  const AB = Math.abs(f.b.p - f.a.p)
  const e = f.ext
  const end = ext && e ? (e.max >= level ? e.maxI : Math.min(b.length - 1, e.passI + 40)) : f.endI
  const from = Math.max(0, f.a.i - 10)
  const to = Math.min(b.length - 1, end + 6, from + 200)
  const sh = (i: number) => i - from
  const price = ext ? f.a.p + f.dir * level * AB : f.b.p - f.dir * level * AB
  const ok = ext ? !!e && e.max >= level : f.end === "B"
  const points: NonNullable<ChartEx["points"]> = [
    { i: sh(f.a.i), p: f.a.p, kind: "ring", label: "A" },
    { i: sh(f.b.i), p: f.b.p, kind: "ring", label: "B" },
  ]
  if (ext) points.push({ i: sh(f.deep.i), p: f.deep.p, kind: "ring", label: "C" })
  return {
    id,
    pair: f.pair,
    tf: "H4",
    digits: digitsOf(f.pair),
    axis: "date",
    bars: pack(slice(b, from, to)),
    segments: [{ i1: sh(f.a.i), p1: f.a.p, i2: sh(f.b.i), p2: f.b.p, kind: "swing" }],
    points,
    hlines: [{ price, kind: "level", from: sh(f.b.i), label: { id: pct(level, "id"), en: pct(level, "en") } }],
    outcome: ok ? "success" : "fail",
    title: exTitle(ok, f.pair, "H4", b[f.b.i].t),
    caption: fibCaption(f, level, ext),
    fromHandout: false,
  }
}

// ─── Supply and demand (Materi Supply dan Demand per Pola) ───────────────

export const SD_PATTERNS = ["dbr", "rbr", "rbd", "dbd", "flip-ds", "flip-sd"] as const

export type ZoneFound = {
  pattern: (typeof SD_PATTERNS)[number]
  pair: string
  dir: Dir
  base: [number, number]
  top: number
  bottom: number
  entryI: number
  entry: number
  stop: number
  target: number
  hit: "target" | "stop" | null
  k: number
  t: number
}

/**
 * Zones as the handout marks them: a base of 1–6 small candles (each at most
 * 1.3× the average range) with moves in and out of at least 1.5× the
 * average range (the move in measured over the two candles before the base,
 * the move out over the candle after it; not printed in the handout).
 * Demand runs from the highest body in the base to the lowest wick, the
 * first candle out included; supply the mirror. Entry is a limit at the
 * near edge on the first return, the stop 10% of the average range past the
 * far edge, the target twice the risk. A zone that closes through its far
 * edge turns into the opposite zone (flip).
 */
export function sdZones(pair: string, b: Bar[], ar: Series): ZoneFound[] {
  const out: ZoneFound[] = []
  const trade = (pattern: ZoneFound["pattern"], base: [number, number], top: number, bottom: number, d: Dir, from: number, entry: number, stop: number) => {
    for (let j = from; j < Math.min(b.length, from + 600); j++) {
      const x = b[j]
      if (d === 1 ? x.l <= entry : x.h >= entry) {
        const target = entry + 2 * (entry - stop)
        let hit: ZoneFound["hit"] = null
        let k = 0
        for (let q = j; q < Math.min(b.length, j + 300); q++) {
          const y = b[q]
          if (d === 1 ? y.l <= stop : y.h >= stop) {
            hit = "stop"
            k = q - j
            break
          }
          if (d === 1 ? y.h >= target : y.l <= target) {
            hit = "target"
            k = q - j
            break
          }
        }
        out.push({ pattern, pair, dir: d, base, top, bottom, entryI: j, entry, stop, target, hit, k, t: x.t })
        return
      }
    }
  }
  for (let i = 3; i < b.length - 10; i++) {
    const avg = ar[i - 1]
    if (avg === null) continue
    let found = -1
    for (let len = 1; len <= 6 && i + len + 1 < b.length; len++) {
      if (range(b[i + len - 1]) > 1.3 * avg) break
      const out1 = b[i + len]
      if (Math.abs(out1.c - out1.o) >= 1.5 * avg) {
        found = len
        break
      }
    }
    if (found < 0) continue
    const e = i + found
    const legIn = b[i - 1].c - b[i - 2].o
    const legOut = b[e].c - b[e].o
    if (Math.abs(legIn) < 1.5 * avg) continue
    const baseBars = b.slice(i, e)
    const demand = legOut > 0
    const pattern: ZoneFound["pattern"] = demand ? (legIn < 0 ? "dbr" : "rbr") : legIn > 0 ? "rbd" : "dbd"
    const near = demand ? Math.max(...baseBars.map((x) => Math.max(x.o, x.c))) : Math.min(...baseBars.map((x) => Math.min(x.o, x.c)))
    const far = demand ? Math.min(...baseBars.map((x) => x.l), b[e].l) : Math.max(...baseBars.map((x) => x.h), b[e].h)
    const top = demand ? near : far
    const bottom = demand ? far : near
    const buf = 0.1 * avg
    const base: [number, number] = [i, e - 1]
    trade(pattern, base, top, bottom, demand ? 1 : -1, e + 1, near, demand ? far - buf : far + buf)
    for (let j = e + 1; j < Math.min(b.length, e + 600); j++) {
      if (demand ? b[j].c < bottom : b[j].c > top) {
        trade(demand ? "flip-ds" : "flip-sd", base, top, bottom, demand ? -1 : 1, j + 1, demand ? bottom : top, demand ? top + buf : bottom - buf)
        break
      }
    }
    i = e
  }
  return out
}

export function zoneCaption(z: ZoneFound): Txt {
  const ok = z.hit === "target"
  const sl = pips(z.pair, z.entry - z.stop)
  const P = (v: number, lang: "id" | "en") => priceText(z.pair, v, lang)
  const zone = (lang: "id" | "en") => `${lang === "id" ? "zona" : "zone"} ${P(z.bottom, lang)} ${lang === "id" ? "sampai" : "to"} ${P(z.top, lang)}`
  const side = z.dir === 1 ? ["beli", "buy"] : ["jual", "sell"]
  const kk = Math.max(1, z.k)
  if (ok)
    return {
      id: `Berhasil, ${z.pair}: ${zone("id")}. Masuk ${side[0]} di ${P(z.entry, "id")}, stop loss ${P(z.stop, "id")} (${sl} pip), target ${P(z.target, "id")}. Target tercapai ${kk} candle setelah masuk.`,
      en: `Worked, ${z.pair}: ${zone("en")}. A ${side[1]} entry at ${P(z.entry, "en")}, stop loss ${P(z.stop, "en")} (${pipWord(sl, "en")}), target ${P(z.target, "en")}. The target was reached ${kk} ${candleWord(kk)} after entry.`,
    }
  return {
    id: `Gagal, ${z.pair}: ${zone("id")}. Masuk ${side[0]} di ${P(z.entry, "id")}, stop loss ${P(z.stop, "id")} (${sl} pip). Zona ditembus ${kk} candle setelah masuk.`,
    en: `Failed, ${z.pair}: ${zone("en")}. A ${side[1]} entry at ${P(z.entry, "en")}, stop loss ${P(z.stop, "en")} (${pipWord(sl, "en")}). The zone broke ${kk} ${candleWord(kk)} after entry.`,
  }
}

export function zoneChart(id: string, b: Bar[], z: ZoneFound): ChartEx {
  const from = Math.max(0, z.base[0] - 25)
  const to = Math.min(b.length - 1, z.entryI + Math.min(z.k, 40) + 4, from + 160)
  const sh = (i: number) => i - from
  const ok = z.hit === "target"
  const kind = z.dir === 1 ? "demand" : "supply"
  return {
    id,
    pair: z.pair,
    tf: "H4",
    digits: digitsOf(z.pair),
    axis: "date",
    bars: pack(slice(b, from, to)),
    highlight: [sh(z.entryI), sh(z.entryI)],
    zones: [{ i1: sh(z.base[0]), i2: sh(to), top: z.top, bottom: z.bottom, kind }],
    hlines: [
      { price: z.stop, kind: "stop", from: sh(z.entryI) },
      { price: z.target, kind: "target", from: sh(z.entryI), label: { id: "Target", en: "Target" } },
    ],
    outcome: ok ? "success" : "fail",
    title: exTitle(ok, z.pair, "H4", z.t),
    caption: zoneCaption(z),
    fromHandout: false,
  }
}

// ─── Sideways whipsaw and a long overbought run (EMA, MACD and RSI pages) ─

export type Whipsaw = { pair: string; from: number; to: number; crosses: number[]; trades: number[]; total: number; range: number; t: number }

/**
 * The window of `len` candles with the most crossings of `fast` over `slow`,
 * scored by how badly turning round at every crossing would have done: the
 * handouts' "berbalik posisi di setiap persilangan".
 */
export function whipsaw(pair: string, b: Bar[], fast: Series, slow: Series, len: number, cutoff: number): Whipsaw | null {
  let best: Whipsaw | null = null
  for (let from = 60; from + len < b.length; from += 5) {
    if (b[from + len].t > cutoff) break
    const crosses: number[] = []
    for (let i = from + 1; i < from + len; i++) {
      const a = fast[i], p = fast[i - 1], s = slow[i], ps = slow[i - 1]
      if (a === null || p === null || s === null || ps === null) continue
      if ((p - ps) * (a - s) < 0) crosses.push(i)
    }
    if (crosses.length < 6) continue
    const trades: number[] = []
    for (let k = 1; k < crosses.length; k++) {
      const dir = (fast[crosses[k - 1]] as number) > (slow[crosses[k - 1]] as number) ? 1 : -1
      trades.push(Math.round((dir * (b[crosses[k]].c - b[crosses[k - 1]].c)) / pipOf(pair)))
    }
    const w = b.slice(from, from + len)
    const range = Math.round((Math.max(...w.map((x) => x.h)) - Math.min(...w.map((x) => x.l))) / pipOf(pair))
    const total = trades.reduce((s, v) => s + v, 0)
    const score = (x: Whipsaw) => x.trades.filter((v) => v < 0).length * 1000 - x.total
    const cand = { pair, from, to: from + len - 1, crosses, trades, total, range, t: b[from].t }
    if (best === null || score(cand) > score(best)) best = cand
  }
  return best
}

export function whipsawCaption(w: Whipsaw, family: "ema" | "macd"): Txt {
  const n = w.trades.length
  const losing = w.trades.filter((v) => v < 0).length
  const len = w.to - w.from + 1
  const allId = losing === n ? "semuanya rugi" : `${losing} di antaranya rugi`
  const allEn = losing === n ? "every one a loss" : `${losing} of them losses`
  const what = family === "ema" ? ["persilangan", "crossings"] : ["crossover", "crossovers"]
  return {
    id: `${w.pair}: dalam ${len} candle ini ada ${w.crosses.length} ${what[0]}. Jika kamu berbalik posisi di setiap ${what[0]}, hasilnya ${n} trade, ${allId}, total ${w.total < 0 ? "−" : "+"}${Math.abs(w.total)} pip sebelum spread. Rentang harganya hanya ${w.range} pip.`,
    en: `${w.pair}: these ${len} candles hold ${w.crosses.length} ${what[1]}. Turning your position round at every one gives ${n} trades, ${allEn}, ${w.total < 0 ? "−" : "+"}${Math.abs(w.total)} pips in total before the spread. The price range is only ${w.range} pips.`,
  }
}

export function whipsawChart(id: string, b: Bar[], I: Ind, w: Whipsaw, family: "ema" | "macd"): ChartEx {
  const sh = (i: number) => i - w.from
  const ex: ChartEx = {
    id,
    pair: w.pair,
    tf: "H4",
    digits: digitsOf(w.pair),
    axis: "date",
    bars: pack(slice(b, w.from, w.to)),
    points: w.crosses.map((i) => {
      const up = family === "ema" ? (I.e20[i] as number) > (I.e50[i] as number) : (I.m.line[i] as number) > (I.m.signal[i] as number)
      return { i: sh(i), p: up ? b[i].l : b[i].h, kind: up ? ("up" as const) : ("down" as const) }
    }),
    outcome: "fail",
    title: exTitle(null, w.pair, "H4", w.t, { id: "Sideways", en: "Sideways" }),
    caption: whipsawCaption(w, family),
    fromHandout: false,
  }
  if (family === "ema") ex.lines = [{ id: "ema50", values: slice(I.e50, w.from, w.to) }, { id: "ema20", values: slice(I.e20, w.from, w.to) }]
  else ex.sub = { kind: "macd", line: slice(I.m.line, w.from, w.to), signal: slice(I.m.signal, w.from, w.to), hist: slice(I.m.hist, w.from, w.to) }
  return ex
}

/** The longest run of RSI above 70, and how far price rose against a sell at its first candle. */
export function overboughtRun(pair: string, b: Bar[], r: Series, cutoff: number) {
  let best: { pair: string; start: number; end: number; adverse: number; t: number } | null = null
  let start = -1
  for (let i = 0; i < b.length && b[i].t <= cutoff; i++) {
    const v = r[i]
    if (v !== null && v > 70) {
      if (start < 0) start = i
    } else if (start >= 0) {
      const len = i - start
      if (!best || len > best.end - best.start + 1) {
        const hi = Math.max(...b.slice(start, i + 30).map((x) => x.h))
        best = { pair, start, end: i - 1, adverse: hi - b[start].c, t: b[start].t }
      }
      start = -1
    }
  }
  return best
}

export function overboughtChart(id: string, b: Bar[], r: Series, run: NonNullable<ReturnType<typeof overboughtRun>>): ChartEx {
  const from = Math.max(0, run.start - 20)
  const to = Math.min(b.length - 1, run.end + 30)
  const len = run.end - run.start + 1
  const month = (lang: "id" | "en") => dateOf(run.t, lang).split(" ").slice(1).join(" ")
  const P = (lang: "id" | "en") => priceText(run.pair, b[run.start].c, lang)
  const adv = pips(run.pair, run.adverse)
  return {
    id,
    pair: run.pair,
    tf: "H4",
    digits: digitsOf(run.pair),
    axis: "date",
    bars: pack(slice(b, from, to)),
    highlight: [run.start - from, run.end - from],
    hlines: [{ price: b[run.start].c, kind: "close", from: run.start - from }],
    sub: { kind: "rsi", values: slice(r, from, to) },
    outcome: "fail",
    title: exTitle(null, run.pair, "H4", run.t, { id: "Overbought", en: "Overbought" }),
    caption: {
      id: `Pada ${month("id")}, RSI ${run.pair} H4 bertahan di atas 70 selama ${len} candle berturut-turut. Jika kamu menjual di candle pertama yang overbought (${P("id")}), harga sempat naik ${adv} pip melawanmu.`,
      en: `In ${month("en")}, ${run.pair}'s H4 RSI stayed above 70 for ${len} candles in a row. Selling on the first overbought candle (${P("en")}) would have seen price rise ${pipWord(adv, "en")} against you.`,
    },
    fromHandout: false,
  }
}

// ─── Dated charts: news releases and longer moves (Level 5) ──────────────

/** UTC seconds of a New York wall-clock time. */
export function nyTime(y: number, mo: number, d: number, hh: number, mm: number): number {
  const guess = Date.UTC(y, mo - 1, d, hh, mm) / 1000
  return guess - nyOffset(guess)
}

/**
 * A window of real candles around a date the handout names: H1 around a
 * release (the candle holding it highlighted, its open dashed: "setengah jam
 * sebelum rilis" for 08:30 releases), or D1 over a longer move.
 */
export function eventChart(id: string, pair: string, tf: "H1" | "D1", b: Bar[], from: number, to: number, mark: number, title: Txt, caption: Txt): ChartEx | null {
  const w = b.filter((x) => x.t >= from && x.t <= to)
  const step = tf === "H1" ? HOUR : 86_400
  const k = w.findIndex((x) => mark >= x.t && mark < x.t + step)
  if (w.length < 5 || k < 0) return null
  return {
    id,
    pair,
    tf,
    digits: digitsOf(pair),
    axis: tf === "H1" ? "wib" : "date",
    bars: pack(w),
    highlight: [k, k],
    hlines: tf === "H1" ? [{ price: w[k].o, kind: "open", from: k }] : undefined,
    outcome: "neutral",
    title,
    caption,
    fromHandout: true,
  }
}

// ─── Revenge trading simulation (Materi Revenge Trading per Bentuk) ──────

export type Trade = { dir: Dir; i: number; entry: number; exit: number; exitI: number; r: number; lot: number }
export type RevengeRun = { pair: string; form: "reenter" | "double" | "reverse" | "nostop"; trades: Trade[]; total: number; t: number }

/**
 * The handout's set-up: an H1 close through the 20-candle high or low opens
 * a trade, stop 1.5× ATR 14, target as far (1:1); a candle touching both is
 * a loss. After a loss the revenge forms: enter again the same way on the
 * next candle, the same with the lot doubled (1, 2, 4, 8), turn round, or
 * take the stop away and wait up to 5 days for price to come back. At most
 * three revenge trades after the first.
 */
export function revengeRuns(pair: string, b: Bar[]): RevengeRun[] {
  const a = atr(b)
  const out: RevengeRun[] = []
  const one = (i: number, dir: Dir, entry: number, lot: number): Trade | null => {
    const d = (a[i] as number) * 1.5
    if (!d) return null
    for (let k = i + 1; k < Math.min(b.length, i + 200); k++) {
      const x = b[k]
      const lost = dir === 1 ? x.l <= entry - d : x.h >= entry + d
      if (lost) return { dir, i, entry, exit: entry - dir * d, exitI: k, r: -lot, lot }
      if (dir === 1 ? x.h >= entry + d : x.l <= entry - d) return { dir, i, entry, exit: entry + dir * d, exitI: k, r: lot, lot }
    }
    return null
  }
  let next = 21
  for (let i = 21; i < b.length - 200; i++) {
    if (i < next || a[i] === null) continue
    const prev = b.slice(i - 20, i)
    const dir: Dir | 0 = b[i].c > Math.max(...prev.map((x) => x.h)) ? 1 : b[i].c < Math.min(...prev.map((x) => x.l)) ? -1 : 0
    if (dir === 0) continue
    const first = one(i, dir, b[i].c, 1)
    if (!first) continue
    next = first.exitI + 1
    if (first.r > 0) continue
    for (const form of ["reenter", "double", "reverse"] as const) {
      const trades = [first]
      let last = first
      for (let n = 1; n <= 3 && last.r < 0; n++) {
        const k = last.exitI + 1
        if (k >= b.length - 1) break
        const d2: Dir = form === "reverse" ? (-last.dir as Dir) : last.dir
        const t = one(k, d2, b[k].o, form === "double" ? 2 ** n : 1)
        if (!t) break
        trades.push(t)
        last = t
      }
      out.push({ pair, form, trades, total: trades.reduce((s, t) => s + t.r, 0), t: b[i].t })
    }
    // No stop: hold the first trade up to 5 days (120 H1 candles) for a return to entry.
    const d = (a[i] as number) * 1.5
    let exitI = Math.min(b.length - 1, i + 120)
    let exit = b[exitI].c
    for (let k = first.exitI; k <= Math.min(b.length - 1, i + 120); k++) {
      if (dir === 1 ? b[k].h >= first.entry : b[k].l <= first.entry) {
        exitI = k
        exit = first.entry
        break
      }
    }
    const r = (dir * (exit - first.entry)) / d
    out.push({ pair, form: "nostop", trades: [{ ...first, exit, exitI, r }], total: r, t: b[i].t })
  }
  return out
}

const rText = (r: number, lang: "id" | "en") => `${r < 0 ? "−" : r > 0 ? "+" : ""}${num(Math.abs(r), Number.isInteger(Math.round(r * 10) / 10) ? 0 : 1, lang)}R`

export function revengeCaption(run: RevengeRun, b: Bar[]): Txt {
  const [f, ...rest] = run.trades
  const P = (v: number, lang: "id" | "en") => priceText(run.pair, v, lang)
  const side = (d: Dir) => (d === 1 ? "buy" : "sell")
  const days = Math.max(1, Math.round((b[run.trades[run.trades.length - 1].exitI].t - b[f.i].t) / 86_400))
  const good = run.total >= 0
  const head = (lang: "id" | "en") => (good ? (lang === "id" ? "Kebetulan berhasil" : "Lucky this time") : lang === "id" ? "Kerugian membesar" : "The loss grows")
  if (run.form === "nostop") {
    const back = f.exit === f.entry
    return {
      id: `${head("id")}, ${run.pair}: ${side(f.dir)} di ${P(f.entry, "id")} pada ${dateOf(b[f.i].t, "id")}. ${back ? `Harga sempat bergerak melawan, lalu kembali ke harga masuk ${days} hari kemudian.` : `Harga tidak kembali dalam lima hari. Rugi yang seharusnya 1R menjadi ${rText(-f.r, "id").replace("+", "")}.`}`,
      en: `${head("en")}, ${run.pair}: ${side(f.dir)} at ${P(f.entry, "en")} on ${dateOf(b[f.i].t, "en")}. ${back ? `Price moved against it, then came back to the entry ${days} ${days === 1 ? "day" : "days"} later.` : `Price didn't come back within five days. A loss that should have been 1R became ${rText(-f.r, "en").replace("+", "")}.`}`,
    }
  }
  const rs = run.trades.map((t) => rText(t.r, "id")).join(", ")
  const rsEn = run.trades.map((t) => rText(t.r, "en")).join(", ")
  const what = {
    reenter: ["masuk lagi ke arah yang sama", "entering again the same way"],
    double: ["masuk lagi dengan lot dikali dua", "entering again with the lot doubled"],
    reverse: ["membalik arah", "turning round"],
  }[run.form]
  return {
    id: `${head("id")}, ${run.pair}, ${dateOf(b[f.i].t, "id")}: ${side(f.dir)} di ${P(f.entry, "id")} kena stop loss, lalu ${rest.length} kali ${what[0]}. Hasil per transaksi: ${rs}. Total ${rText(run.total, "id")} dalam ${days} hari.`,
    en: `${head("en")}, ${run.pair}, ${dateOf(b[f.i].t, "en")}: a ${side(f.dir)} at ${P(f.entry, "en")} was stopped out, then ${rest.length} more ${rest.length === 1 ? "trade" : "trades"} ${what[1]}. Results: ${rsEn}. ${rText(run.total, "en")} in total over ${days} ${days === 1 ? "day" : "days"}.`,
  }
}

export function revengeChart(id: string, b: Bar[], run: RevengeRun): ChartEx {
  const first = run.trades[0]
  const last = run.trades[run.trades.length - 1]
  const from = Math.max(0, first.i - 20)
  const to = Math.min(b.length - 1, last.exitI + 6, from + 160)
  const sh = (i: number) => i - from
  const points: NonNullable<ChartEx["points"]> = []
  run.trades.forEach((t, k) => {
    points.push({ i: sh(t.i), p: t.entry, kind: t.dir === 1 ? "buy" : "sell", label: String(k + 1) })
    if (t.exitI <= to) points.push({ i: sh(t.exitI), p: t.exit, kind: t.r < 0 ? "loss" : "win" })
  })
  return {
    id,
    pair: run.pair,
    tf: "H1",
    digits: digitsOf(run.pair),
    axis: "wib",
    bars: pack(slice(b, from, to)),
    points,
    outcome: run.total >= 0 ? "success" : "fail",
    title: exTitle(null, run.pair, "H1", run.t, run.total >= 0 ? { id: "Kebetulan berhasil", en: "Lucky this time" } : { id: "Kerugian membesar", en: "The loss grows" }),
    caption: revengeCaption(run, b),
    fromHandout: false,
  }
}

// ─── Tebak Pattern: practice questions ───────────────────────────────────

/** A seeded PRNG (mulberry32), so the practice pool is the same on every build. */
export function prng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Support and resistance from the visible candles: swing points within half an average range, two or more of them. */
export function levelsIn(b: Bar[], from: number, to: number, avg: number): number[] {
  const piv = fractals(b.slice(from, to + 1), 2).map((p) => p.p)
  const out: number[] = []
  const used = new Set<number>()
  piv.forEach((p, k) => {
    if (used.has(k)) return
    const group = piv.map((q, m) => ({ q, m })).filter(({ q }) => Math.abs(q - p) <= 0.5 * avg)
    if (group.length >= 2) {
      group.forEach(({ m }) => used.add(m))
      out.push(group.reduce((s, { q }) => s + q, 0) / group.length)
    }
  })
  return out
}

export type Facts = { trend: boolean; level: boolean; room: boolean }
export type Practice = {
  id: string
  level: 2 | 4
  pattern: string
  chart: ChartEx
  /** Candles shown before the answer; the rest play after it. */
  visible: number
  /** The candles that make the pattern (tap these on "Sedang"), relative to the chart. */
  keys: number[]
  dir: Dir | 0
  facts: Facts
  /** Judged only on what's visible: the pattern's way if trend, level and room all hold, else wait. */
  answer: "buy" | "sell" | "wait"
  /** What happened after, by the lesson's test. */
  worked: boolean | null
  /** Stop and target (or the 10-candle check) distances in pips, for Rex's explanation. */
  stopPips: number
  roomPips: number | null
}

/**
 * A candlestick question: 30 candles before the pattern, the pattern, and
 * the 10-candle check after it. Trend: the pattern's own trend condition
 * (soldiers and crows: not already moving their way); level: the pattern's
 * end within half an average range of a visible support (resistance for
 * a bearish one); room: the nearest opposite level at least 1.5× the stop
 * away, or none in view.
 */
export function candlePractice(id: string, b: Bar[], ar: Series, s20: Series, f: CandleFound): Practice | null {
  const from = f.from - 30
  if (from < 0 || f.to + 10 >= b.length) return null
  const avg = ar[f.to] as number
  const lv = levelsIn(b, from, f.from - 1, avg)
  const entry = b[f.to].c
  const bull = f.dir === 1
  const end = bull ? Math.min(...b.slice(f.from, f.to + 1).map((x) => x.l)) : Math.max(...b.slice(f.from, f.to + 1).map((x) => x.h))
  const tr = trendAt(b, s20, f.from - 1)
  const trend = f.pattern === "three-white-soldiers" ? tr !== 1 : f.pattern === "three-black-crows" ? tr !== -1 : f.pattern === "marubozu" ? true : f.dir !== 0
  const level = f.dir !== 0 && lv.some((p) => Math.abs(p - end) <= 0.5 * avg && (bull ? p <= entry : p >= entry))
  const opp = lv.filter((p) => (bull ? p > entry : p < entry)).map((p) => Math.abs(p - entry))
  const nearest = opp.length ? Math.min(...opp) : null
  const room = f.dir !== 0 && (nearest === null || nearest >= 1.5 * f.slDist)
  const facts = { trend, level, room }
  const chart = candleChart(id, b, f)
  // The practice window: 30 before, not the lesson's 20.
  chart.bars = pack(slice(b, from, f.to + 10))
  chart.highlight = [f.from - from, f.to - from]
  chart.hlines = []
  return {
    id,
    level: 2,
    pattern: f.pattern,
    chart,
    visible: f.to - from + 1,
    keys: Array.from({ length: f.to - f.from + 1 }, (_, k) => f.from - from + k),
    dir: f.dir,
    facts,
    answer: f.dir !== 0 && trend && level && room ? (bull ? "buy" : "sell") : "wait",
    worked: candleSucceeded(f),
    stopPips: pips(f.pair, f.slDist),
    roomPips: nearest === null ? null : pips(f.pair, nearest),
  }
}

/** Where each chart pattern's "stop loss umum" sits, per the handout's tables. */
function patternStop(b: Bar[], f: PatternFound): number {
  const p = f.piv
  switch (f.pattern) {
    case "double-top":
      return Math.max(p[1].p, p[3].p)
    case "double-bottom":
      return Math.min(p[1].p, p[3].p)
    case "head-and-shoulders":
    case "inverse-head-and-shoulders":
      return p[5].p
    case "bull-flag":
    case "bear-flag":
      return p[2].p
    case "ascending-triangle":
    case "descending-triangle":
      return p[2].p
    default:
      return f.other ? at(f.other, f.j) : b[f.j].c - f.dir * f.height
  }
}

/**
 * A chart-pattern question: from before the pattern to its breakout close,
 * then up to 40 more candles. Trend and level hold by the pattern's rules
 * (a prior move, a close through the line); room: the target at least 1.5×
 * as far as the pattern's own stop, the check the handout's worked plan does.
 */
export function patternPractice(id: string, b: Bar[], f: PatternFound): Practice | null {
  const from = Math.max(0, f.piv[0].i - 15)
  const after = Math.min(40, f.race.k + 3)
  if (f.j + after >= b.length || f.race.hit === null) return null
  const chart = patternChart(id, b, f)
  chart.bars = pack(slice(b, from, f.j + after))
  const sh = (i: number) => i - from
  // patternChart starts at its own first candle: move its lines onto this chart, shown only after the answer.
  const d = Math.max(0, f.piv[0].i - 12) - from
  const last = chart.bars.length - 1
  chart.segments = (chart.segments ?? []).map((s) => ({ ...s, i1: s.i1 + d, i2: s.i2 + d }))
  chart.points = (chart.points ?? []).map((p) => ({ ...p, i: p.i + d }))
  chart.hlines = (chart.hlines ?? []).map((h) => ({ ...h, from: (h.from ?? 0) + d, to: Math.min(last, (h.to ?? last - d) + d) }))
  const entry = b[f.j].c
  const stopDist = Math.abs(entry - patternStop(b, f))
  const roomDist = Math.abs(f.target - entry)
  const room = stopDist > 0 && roomDist >= 1.5 * stopDist
  const keyPiv = f.pattern === "double-top" || f.pattern === "double-bottom" ? [f.piv[1], f.piv[3]] : f.pattern.includes("head") ? [f.piv[1], f.piv[3], f.piv[5]] : f.pattern.includes("flag") ? [f.piv[0], f.piv[1]] : f.piv
  return {
    id,
    level: 4,
    pattern: f.pattern,
    chart,
    visible: f.j - from + 1,
    keys: keyPiv.map((p) => sh(p.i)),
    dir: f.dir,
    facts: { trend: true, level: true, room },
    answer: room ? (f.dir === 1 ? "buy" : "sell") : "wait",
    worked: f.race.hit === "target",
    stopPips: pips(f.pair, stopDist),
    roomPips: pips(f.pair, roomDist),
  }
}
