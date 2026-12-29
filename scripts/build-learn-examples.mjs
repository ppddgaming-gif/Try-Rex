// Builds lib/learn/examples.json: the real chart examples Belajar 101 shows,
// found in "Data for Trading game" with the rules in lib/learn/detect.ts
// (the Data Learn 101 handouts' own methods). Plain Node (it runs the
// TypeScript file directly); no dependencies.
//
//   node scripts/build-learn-examples.mjs "<Data for Trading game>"
//
// Only the windows that are shown are written. Nothing after CUTOFF is used,
// so no example reads like a signal for the market as it is now. For each
// example the handout describes (pair and numbers), the matching detection
// is preferred; otherwise the clearest one is chosen, and the report says so.

import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import * as D from "../lib/learn/detect.ts"

const ROOT = process.argv[2]
if (!ROOT) {
  console.error('usage: node scripts/build-learn-examples.mjs "<Data for Trading game>"')
  process.exit(1)
}
const OUT = new URL("../lib/learn/examples.json", import.meta.url)
export const CUTOFF = Date.UTC(2026, 8, 30) / 1000
const PAIRS = ["EURUSD", "GBPUSD", "USDJPY", "AUDUSD", "USDCAD", "EURJPY", "EURAUD", "GBPCAD", "GBPNZD"]

const report = []
const note = (s) => report.push(s)

function load(pair, tf) {
  const dir = join(ROOT, pair)
  const file = readdirSync(dir).find((f) => f.startsWith(`${pair}${tf}`) && f.endsWith(".csv"))
  return D.parseCsv(readFileSync(join(dir, file), "utf8"))
}

const data = {}
for (const pair of PAIRS) {
  const h1 = load(pair, "H1")
  data[pair] = { h1, h4: D.toH4(h1) }
}
note(`loaded ${PAIRS.length} pairs, ${Object.values(data).reduce((n, d) => n + d.h1.length, 0)} H1 candles`)

const examples = {}
const practice = []

// ─── Candlestick patterns ─────────────────────────────────────────────────

// The handout's two examples per pattern: pair, pips moved in 10 candles, stop distance.
const CANDLE_SPEC = {
  hammer: [["USDCAD", 91, 28], ["GBPCAD", -130, 44]],
  "inverted-hammer": [["EURJPY", 158, 20], ["EURAUD", -187, 17]],
  "hanging-man": [["GBPUSD", -108, 5], ["USDJPY", 66, 3]],
  "shooting-star": [["EURAUD", -246, 54], ["USDJPY", 194, 62]],
  doji: [["GBPCAD", 155, null], ["EURAUD", -132, null]],
  "dragonfly-doji": [["USDJPY", 141, 62], ["USDCAD", -105, 29]],
  "gravestone-doji": [["GBPNZD", -358, 210], ["EURUSD", 72, 31]],
  marubozu: [["USDJPY", 223, 101], ["AUDUSD", -89, 45]],
  "bullish-engulfing": [["GBPUSD", 100, 42], ["GBPCAD", -110, 76]],
  "bearish-engulfing": [["AUDUSD", -118, 60], ["USDJPY", 85, 25]],
  "bullish-harami": [["GBPUSD", 110, 18], ["EURUSD", -103, 13]],
  "bearish-harami": [["USDCAD", -249, 46], ["GBPUSD", 78, 38]],
  "tweezer-bottom": [["USDCAD", 67, 20], ["EURUSD", -76, 60]],
  "tweezer-top": [["EURAUD", -120, 41], ["USDJPY", 218, 44]],
  "morning-star": [["AUDUSD", 138, 57], ["GBPUSD", -74, 73]],
  "evening-star": [["GBPNZD", -267, 169], ["EURAUD", 224, 68]],
  "three-white-soldiers": [["EURJPY", 250, 151], ["EURUSD", -161, 173]],
  "three-black-crows": [["EURAUD", -122, 83], ["AUDUSD", 56, 42]],
}

const found = Object.fromEntries(D.CANDLE_PATTERNS.map((p) => [p, []]))
for (const pair of PAIRS) {
  const b = data[pair].h4
  const ar = D.avgRange(b)
  const s20 = D.sma(b.map((x) => x.c), 20)
  for (let i = 21; i < b.length - 11; i++) {
    for (const hit of D.candleHits(b, i, ar, s20)) {
      const f = D.candleOutcome(pair, b, hit)
      if (f) found[hit.pattern].push({ ...f, bars: b })
    }
  }
}
const pipsOf = (pair, d) => Math.round(d / D.pipOf(pair))
const early = (f) => f.t <= CUTOFF && f.from >= 25

/**
 * One example per slot: the handout's own when a detection has its pair and
 * numbers, else the clearest that fits `want`. `score` ranks the fallbacks.
 */
function pick(list, matches, want, score) {
  const ok = list.filter((f) => early(f) && want(f))
  const own = ok.find(matches)
  if (own) return { f: own, own: true }
  const best = ok.reduce((a, f) => (a === null || score(f) > score(a) ? f : a), null)
  return best ? { f: best, own: false } : null
}

for (const p of D.CANDLE_PATTERNS) {
  const list = found[p]
  const [okSpec, failSpec] = CANDLE_SPEC[p]
  const match = ([pair, mv, sl]) => (f) => f.pair === pair && pipsOf(f.pair, f.move) === mv && (sl === null || pipsOf(f.pair, f.slDist) === sl)
  const neutral = p === "doji"
  const clear = (f) => Math.abs(f.move) / Math.max(f.slDist, D.pipOf(f.pair) * 5)
  const picks = neutral
    ? [pick(list, match(okSpec), (f) => f.move > 0, (f) => f.move), pick(list, match(failSpec), (f) => f.move < 0, (f) => -f.move)]
    : [
        pick(list, match(okSpec), (f) => D.candleSucceeded(f) && f.touched === null, clear),
        pick(list, match(failSpec), (f) => !D.candleSucceeded(f) && f.touched !== null, (f) => clear(f) - f.touched),
      ]
  picks.forEach((r, k) => {
    const id = `cs-${p}-${k === 0 ? "a" : "b"}`
    if (!r) return note(`!! ${id}: no example`)
    const ex = D.candleChart(id, r.f.bars, r.f)
    ex.fromHandout = r.own
    examples[id] = ex
    note(`${id}: ${r.own ? "handout example" : "own pick"} ${r.f.pair} ${D.dateOf(r.f.t, "en")}`)
  })
}

// ─── Level 4: chart patterns, EMA, RSI, MACD, Fibonacci, supply/demand ────

const priceKey = (pair, p) => D.priceText(pair, p, "en")
const near = (a, b, tol = 1) => Math.abs(a - b) <= tol

/** One success and one failure per kind, the handout's own when its numbers turn up. */
function pickPair(prefix, kind, list, isOk, okMatch, failMatch, okScore, failScore, chart) {
  const usable = list.filter((f) => f.t <= CUTOFF)
  const slots = [
    [`${prefix}-${kind}-a`, usable.filter(isOk), okMatch, okScore],
    [`${prefix}-${kind}-b`, usable.filter((f) => !isOk(f)), failMatch, failScore],
  ]
  for (const [id, pool, match, score] of slots) {
    const own = match ? pool.find(match) : undefined
    const f = own ?? pool.reduce((a, x) => (a === null || score(x) > score(a) ? x : a), null)
    if (!f) {
      note(`!! ${id}: no example`)
      continue
    }
    const ex = chart(id, f)
    ex.fromHandout = !!own
    examples[id] = ex
    note(`${id}: ${own ? "handout example" : "own pick"} ${f.pair} ${D.dateOf(f.t, "en")}`)
  }
}

const PATTERN_SPEC = {
  "double-top": [["EURUSD", 103], ["GBPCAD", 188, 46]],
  "double-bottom": [["USDCAD", 110], ["GBPNZD", 249, 25]],
  "head-and-shoulders": [["EURUSD", 112], ["EURAUD", 287, 65]],
  "inverse-head-and-shoulders": [["GBPCAD", 253], ["EURJPY", 166, 14]],
  "rising-wedge": [["GBPNZD", 378], ["EURUSD", 291, 43]],
  "falling-wedge": [["EURUSD", 219], ["GBPUSD", 288, 57]],
  "bull-flag": [["EURJPY", 193], ["GBPUSD", 205, 31]],
  "bear-flag": [["GBPUSD", 256], ["USDCAD", 176, 4]],
  "ascending-triangle": [["EURJPY", 397], ["USDJPY", 191, 31]],
  "descending-triangle": [["GBPCAD", 258], ["USDJPY", 547, 115]],
  "symmetrical-triangle": [["GBPUSD", 184], ["EURAUD", 548, 117]],
  rectangle: [["EURJPY", 145], ["GBPNZD", 202, 15]],
}
const patterns = Object.fromEntries(D.CHART_PATTERNS.map((p) => [p, []]))
for (const pair of PAIRS) {
  const b = data[pair].h4
  for (const f of D.chartPatterns(pair, b, D.avgRange(b))) patterns[f.pattern].push({ ...f, bars: b })
}
for (const p of D.CHART_PATTERNS) {
  note(`pattern ${p}: ${patterns[p].length} found`)
  const [[okPair, okH], [fPair, fTp, fMfe]] = PATTERN_SPEC[p]
  pickPair(
    "cp",
    p,
    patterns[p].filter((f) => f.race.hit !== null),
    (f) => f.race.hit === "target",
    (f) => f.pair === okPair && near(pipsOf(f.pair, f.height), okH),
    (f) => f.pair === fPair && near(Math.abs(pipsOf(f.pair, f.target - f.bars[f.j].c)), fTp) && near(pipsOf(f.pair, f.race.mfe), fMfe),
    (f) => -Math.abs(f.race.k - 25) + f.t / 1e12,
    (f) => -Math.abs(f.race.k - 12) + f.t / 1e12,
    (id, f) => D.patternChart(id, f.bars, f),
  )
}

// Signals: the handout's examples by pair and entry price.
const EMA_SPEC = {
  "cross-up": [["EURAUD", "1.7787"], ["EURUSD", "1.1438"]],
  "cross-down": [["GBPCAD", "1.8609"], ["EURUSD", "1.1692"]],
  "pb20-up": [["GBPCAD", "1.8177"], ["USDJPY", "161.76"]],
  "pb20-down": [["USDCAD", "1.3830"], ["AUDUSD", "0.6901"]],
  "pb50-up": [["USDCAD", "1.3749"], ["GBPNZD", "2.3017"]],
  "pb50-down": [["GBPUSD", "1.2422"], ["GBPCAD", "1.8698"]],
}
const RSI_SPEC = {
  exit30: [["GBPUSD", "1.3377"], ["AUDUSD", "0.7070"]],
  exit70: [["USDJPY", "144.74"], ["USDCAD", "1.4153"]],
  "x50-up": [["AUDUSD", "0.6517"], ["EURAUD", "1.7445"]],
  "x50-down": [["USDJPY", "155.93"], ["USDCAD", "1.3634"]],
  "pb-up": [["GBPNZD", "2.1904"], ["EURUSD", "1.1652"]],
  "pb-down": [["USDCAD", "1.3689"], ["USDJPY", "154.32"]],
  "fs-up": [["EURAUD", "1.5976"], ["EURUSD", "1.1230"]],
  "fs-down": [["GBPCAD", "1.8878"], ["USDCAD", "1.3743"]],
  "div-bull": [["EURJPY", "159.66", "p2"], ["GBPCAD", "1.8181", "p2"]],
  "div-bear": [["AUDUSD", "0.6707", "p2"], ["GBPUSD", "1.2725", "p2"]],
}
const MACD_SPEC = {
  "cross-up": [["GBPUSD", "1.3398"], ["AUDUSD", "0.7030"]],
  "cross-down": [["AUDUSD", "0.6836"], ["EURUSD", "1.1225"]],
  "zero-up": [["USDJPY", "154.53"], ["AUDUSD", "0.6660"]],
  "zero-down": [["USDCAD", "1.3774"], ["EURUSD", "1.0421"]],
  "hist-neg": [["USDCAD", "1.4220"], ["GBPUSD", "1.3278"]],
  "hist-pos": [["EURAUD", "1.6201"], ["GBPCAD", "1.6727"]],
  "div-bull": [["GBPNZD", "2.2878", "p2"], ["GBPCAD", "1.8432", "p2"]],
  "div-bear": [["GBPNZD", "2.1907", "p2"], ["USDCAD", "1.4316", "p2"]],
}
const signalMatch = ([pair, price, where]) => (f) => {
  if (f.pair !== pair) return false
  if (where === "p2") return priceKey(f.pair, f.dir === 1 ? f.bars[f.info.p2].l : f.bars[f.info.p2].h) === price
  return priceKey(f.pair, f.entry) === price
}
const ind = {}
for (const pair of PAIRS) ind[pair] = D.indicators(data[pair].h4)
for (const [family, kinds, spec, find] of [
  ["ema", D.EMA_SETUPS, EMA_SPEC, D.emaSignals],
  ["rsi", D.RSI_SIGNALS, RSI_SPEC, D.rsiSignals],
  ["macd", D.MACD_SIGNALS, MACD_SPEC, D.macdSignals],
]) {
  const all = Object.fromEntries(kinds.map((k) => [k, []]))
  for (const pair of PAIRS) for (const f of find(pair, data[pair].h4, ind[pair])) all[f.kind].push({ ...f, bars: data[pair].h4 })
  for (const k of kinds) {
    note(`${family} ${k}: ${all[k].length} found`)
    const [okS, failS] = spec[k]
    pickPair(
      family,
      k,
      all[k].filter((f) => f.race.hit !== null),
      (f) => f.race.hit === "target",
      signalMatch(okS),
      signalMatch(failS),
      (f) => -Math.abs(f.race.k - 12) + f.t / 1e12,
      (f) => -Math.abs(f.race.k - 8) + f.t / 1e12,
      (id, f) => D.signalChart(id, f.bars, ind[f.pair], f),
    )
  }
}

// Fibonacci: the level's price identifies the handout's example.
const FIB_SPEC = {
  0.236: [["GBPNZD", "2.1338"], ["EURAUD", "1.6652"]],
  0.382: [["GBPCAD", "1.7869"], ["USDJPY", "146.02"]],
  0.5: [["GBPUSD", "1.2266"], ["EURJPY", "184.17"]],
  0.618: [["EURJPY", "163.49"], ["USDCAD", "1.3783"]],
  0.786: [["AUDUSD", "0.6483"], ["GBPNZD", "2.2933"]],
  1.272: [["GBPCAD", "1.7343"], ["USDJPY", "160.22"]],
  1.618: [["AUDUSD", "0.6976"], ["EURAUD", "1.6924"]],
  2.618: [["EURUSD", "1.2078"], ["GBPCAD", "1.8491"]],
}
const legs = []
for (const pair of PAIRS) {
  const b = data[pair].h4
  for (const f of D.fibLegs(pair, b, D.avgRange(b))) legs.push({ ...f, bars: b, t: b[f.b.i].t })
}
note(`fibonacci legs: ${legs.length}`)
const levels = [0.236, 0.382, 0.5, 0.618, 0.786]
for (const lv of levels) {
  const next = levels[levels.indexOf(lv) + 1] ?? 1
  const at = (f) => priceKey(f.pair, f.b.p - f.dir * lv * Math.abs(f.b.p - f.a.p))
  const pool = legs.filter((f) => (f.end === "B" ? f.depth >= lv && f.depth < next : !!f.touch[String(lv)]))
  const [okS, failS] = FIB_SPEC[lv]
  pickPair(
    "fib",
    String(lv * 1000),
    pool,
    (f) => f.end === "B",
    (f) => f.pair === okS[0] && at(f) === okS[1],
    (f) => f.pair === failS[0] && at(f) === failS[1],
    (f) => -(f.endI - f.deep.i),
    (f) => -(f.endI - f.touch[String(lv)].i),
    (id, f) => D.fibChart(id, f.bars, f, lv, false),
  )
}
for (const lv of [1.272, 1.618, 2.618]) {
  const at = (f) => priceKey(f.pair, f.a.p + f.dir * lv * Math.abs(f.b.p - f.a.p))
  const pool = legs.filter((f) => f.ext && (f.ext.max >= lv || f.ext.broke))
  const [okS, failS] = FIB_SPEC[lv]
  pickPair(
    "fib",
    String(Math.round(lv * 1000)),
    pool,
    (f) => f.ext.max >= lv,
    (f) => f.pair === okS[0] && at(f) === okS[1],
    (f) => f.pair === failS[0] && at(f) === failS[1],
    (f) => -(f.ext.maxI - f.ext.passI),
    (f) => f.ext.max,
    (id, f) => D.fibChart(id, f.bars, f, lv, true),
  )
}

// Supply and demand: the handout's entries.
const SD_SPEC = {
  dbr: [["USDCAD", "1.3856"], ["AUDUSD", "0.6396"]],
  rbr: [["EURJPY", "168.28"], ["GBPCAD", "1.8549"]],
  rbd: [["USDCAD", "1.4445"], ["EURUSD", "1.1697"]],
  dbd: [["AUDUSD", "0.5965"], ["EURUSD", "1.0660"]],
  "flip-ds": [["GBPUSD", "1.2619"], ["GBPNZD", "1.9341"]],
  "flip-sd": [["GBPNZD", "2.2940"], ["GBPUSD", "1.2288"]],
}
const zones = Object.fromEntries(D.SD_PATTERNS.map((p) => [p, []]))
for (const pair of PAIRS) {
  const b = data[pair].h4
  for (const z of D.sdZones(pair, b, D.avgRange(b))) zones[z.pattern].push({ ...z, bars: b })
}
for (const p of D.SD_PATTERNS) {
  note(`zone ${p}: ${zones[p].length} found`)
  const [okS, failS] = SD_SPEC[p]
  pickPair(
    "sd",
    p,
    zones[p].filter((z) => z.hit !== null && z.base[0] >= 25),
    (z) => z.hit === "target",
    (z) => z.pair === okS[0] && priceKey(z.pair, z.entry) === okS[1],
    (z) => z.pair === failS[0] && priceKey(z.pair, z.entry) === failS[1],
    (z) => -Math.abs(z.k - 8) + z.t / 1e12,
    (z) => -Math.abs(z.k - 5) + z.t / 1e12,
    (id, z) => D.zoneChart(id, z.bars, z),
  )
}

// ─── Extras the handouts show: sideways whipsaw, a long overbought run ────

for (const [family, len] of [["ema", 80], ["macd", 50]]) {
  let best = null
  for (const pair of PAIRS) {
    const b = data[pair].h4
    const I = ind[pair]
    const w = family === "ema" ? D.whipsaw(pair, b, I.e20, I.e50, len, CUTOFF) : D.whipsaw(pair, b, I.m.line, I.m.signal, len, CUTOFF)
    if (w && (!best || w.trades.filter((v) => v < 0).length * 1000 - w.total > best.trades.filter((v) => v < 0).length * 1000 - best.total)) best = w
  }
  if (best) {
    examples[`${family}-sideways`] = D.whipsawChart(`${family}-sideways`, data[best.pair].h4, ind[best.pair], best, family)
    note(`${family}-sideways: ${best.pair} ${D.dateOf(best.t, "en")}, ${best.crosses.length} crossings, ${best.total} pips`)
  }
}
{
  let best = null
  for (const pair of PAIRS) {
    const r = D.overboughtRun(pair, data[pair].h4, ind[pair].r, CUTOFF)
    if (r && (!best || r.end - r.start > best.end - best.start)) best = r
  }
  examples["rsi-overbought"] = D.overboughtChart("rsi-overbought", data[best.pair].h4, ind[best.pair].r, best)
  note(`rsi-overbought: ${best.pair} ${D.dateOf(best.t, "en")}, ${best.end - best.start + 1} candles`)
}

// ─── Level 5: the handouts' dated charts ──────────────────────────────────

const d1 = {}
for (const pair of ["EURUSD", "USDJPY"]) d1[pair] = D.toD1(data[pair].h1)
const day = (y, m, d) => Date.UTC(y, m - 1, d) / 1000
const blank = { id: "", en: "" }
/** [id, pair, "H1" | "D1", the moment to mark, window from, window to, title prefix id, en] */
const EVENTS = [
  ["fa-rate-a", "USDJPY", "D1", day(2022, 3, 16), day(2022, 3, 1), day(2022, 10, 31), "Sesuai teori", "As theory says"],
  ["fa-rate-b", "EURUSD", "D1", day(2024, 9, 18), day(2024, 9, 1), day(2025, 1, 31), "Berlawanan", "The opposite"],
  ["fa-fed-a", "EURUSD", "H1", D.nyTime(2023, 12, 13, 14, 0), 0, 0, "Ditahan, dolar melemah", "Held, the dollar weakens"],
  ["fa-fed-b", "EURUSD", "H1", D.nyTime(2024, 12, 18, 14, 0), 0, 0, "Dipangkas, dolar menguat", "Cut, the dollar strengthens"],
  ["fa-cpi-a", "EURUSD", "H1", D.nyTime(2022, 11, 10, 8, 30), 0, 0, "Sesuai teori", "As theory says"],
  ["fa-cpi-b", "EURUSD", "H1", D.nyTime(2022, 10, 13, 8, 30), 0, 0, "Berbalik", "Reversed"],
  ["fa-nfp-a", "EURUSD", "H1", D.nyTime(2023, 2, 3, 8, 30), 0, 0, "Sesuai teori", "As theory says"],
  ["fa-nfp-b", "EURUSD", "H1", D.nyTime(2022, 11, 4, 8, 30), 0, 0, "Berlawanan", "The opposite"],
  ["fa-risk-a", "USDJPY", "D1", day(2024, 8, 5), day(2024, 7, 1), day(2024, 8, 30), "Sesuai teori", "As theory says"],
  ["fa-risk-b", "USDJPY", "D1", day(2022, 2, 24), day(2022, 2, 1), day(2022, 4, 15), "Berlawanan", "The opposite"],
  ["gdp-1a", "EURUSD", "H1", D.nyTime(2023, 7, 27, 8, 30), 0, 0, "Sesuai teori", "As theory says"],
  ["gdp-1b", "EURUSD", "H1", D.nyTime(2019, 4, 26, 8, 30), 0, 0, "Berlawanan", "The opposite"],
  ["gdp-2a", "EURUSD", "H1", D.nyTime(2016, 7, 29, 8, 30), 0, 0, "Sesuai teori", "As theory says"],
  ["gdp-2b", "EURUSD", "H1", D.nyTime(2023, 4, 27, 8, 30), 0, 0, "Berlawanan", "The opposite"],
  ["gdp-3a", "EURUSD", "H1", D.nyTime(2020, 1, 30, 8, 30), 0, 0, "Tenang", "Calm"],
  ["gdp-3b", "EURUSD", "H1", D.nyTime(2012, 7, 27, 8, 30), 0, 0, "Tetap bergerak", "Moving anyway"],
  ["gdp-4a", "EURUSD", "H1", D.nyTime(2024, 1, 25, 8, 30), 0, 0, "Contoh 1", "Example 1"],
  ["gdp-4b", "EURUSD", "H1", D.nyTime(2025, 1, 30, 8, 30), 0, 0, "Contoh 2", "Example 2"],
]
for (const [id, pair, tf, mark, from, to, pid, pen] of EVENTS) {
  const b = tf === "H1" ? data[pair].h1 : d1[pair]
  // H1: from 8 hours before the release to two hours after the New York close.
  const wFrom = tf === "H1" ? mark - 8 * 3600 : from
  const close = tf === "H1" ? D.nyTime(...ymd(mark), 17, 0) + 2 * 3600 : to
  const ex = D.eventChart(id, pair, tf, b, wFrom, close, mark, D.exTitle(null, pair, tf, mark, { id: pid, en: pen }), blank)
  if (!ex) note(`!! ${id}: no data around ${D.dateOf(mark, "en")}`)
  else {
    examples[id] = ex
    note(`${id}: ${pair} ${tf} ${D.dateOf(mark, "en")}, ${ex.bars.length} candles`)
  }
}
function ymd(t) {
  const d = new Date((t + D.nyOffset(t)) * 1000)
  return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()]
}

// ─── Level 6: revenge trading, simulated on real H1 prices ────────────────

const REVENGE_SPEC = {
  reenter: [["EURUSD", "1.1800", null], ["GBPUSD", "1.3029", "5 Nov 2025"]],
  double: [["EURUSD", null, "18 Apr 2024"], ["GBPUSD", null, "6 Jan 2026"]],
  reverse: [["EURUSD", "1.0688", "7 Nov 2024"], ["EURUSD", null, "23 Apr 2024"]],
  nostop: [["EURUSD", "1.0838", "27 Jan 2023"], ["AUDUSD", "0.6185", "17 Jan 2025"]],
}
const runs = { reenter: [], double: [], reverse: [], nostop: [] }
for (const pair of ["EURUSD", "GBPUSD", "AUDUSD", "USDJPY", "USDCAD"]) {
  const b = data[pair].h1
  for (const r of D.revengeRuns(pair, b)) runs[r.form].push({ ...r, bars: b })
}
for (const form of Object.keys(runs)) {
  const list = runs[form].filter((r) => r.t <= CUTOFF && r.trades[0].i >= 25)
  const [okS, failS] = REVENGE_SPEC[form]
  const match = ([pair, price, date]) => (r) =>
    r.pair === pair && (price === null || priceKey(r.pair, r.trades[0].entry) === price) && (date === null || D.dateOf(r.t, "en") === date)
  const okPool = list.filter((r) => (form === "nostop" ? r.trades[0].exit === r.trades[0].entry : r.total >= 0 && r.trades.length >= 2))
  const failPool = list.filter((r) => (form === "nostop" ? r.total < -3 : r.total <= -3))
  for (const [id, pool, m, score] of [
    // Fallbacks close to the handout's own sizes (0R or +1R lucky; −4R, −15R, −6.5R costly), newer first.
    [`rv-${form}-a`, okPool, match(okS), (r) => -r.trades.length - (r.trades.at(-1).exitI - r.trades[0].i) / 100 + r.t / 1e12],
    [`rv-${form}-b`, failPool, match(failS), (r) => -Math.abs(r.total - { reenter: -4, double: -15, reverse: -4, nostop: -6.5 }[form]) + r.t / 1e12],
  ]) {
    const own = pool.find(m)
    const r = own ?? pool.reduce((a, x) => (a === null || score(x) > score(a) ? x : a), null)
    if (!r) {
      note(`!! ${id}: no example`)
      continue
    }
    const ex = D.revengeChart(id, r.bars, r)
    ex.fromHandout = !!own
    examples[id] = ex
    note(`${id}: ${own ? "handout example" : "own pick"} ${r.pair} ${D.dateOf(r.t, "en")} total ${r.total.toFixed(1)}R`)
  }
}

// ─── Tebak Pattern: a seeded, unfiltered sample of every pattern ──────────

{
  const rand = D.prng(101)
  const sample = (list, k) => {
    const pool = list.filter((f) => f.t <= CUTOFF)
    const out = []
    const used = new Set()
    while (out.length < k && used.size < pool.length) {
      const i = Math.floor(rand() * pool.length)
      if (used.has(i)) continue
      used.add(i)
      out.push(pool[i])
    }
    return out
  }
  for (const p of D.CANDLE_PATTERNS) {
    sample(found[p], 8).forEach((f, k) => {
      const b = f.bars
      const q = D.candlePractice(`q2-${p}-${k}`, b, D.avgRange(b), D.sma(b.map((x) => x.c), 20), f)
      if (q) practice.push(q)
    })
  }
  for (const p of D.CHART_PATTERNS) {
    sample(patterns[p].filter((f) => f.race.hit !== null), 8).forEach((f, k) => {
      const q = D.patternPractice(`q4-${p}-${k}`, f.bars, f)
      if (q) practice.push(q)
    })
  }
  note(`practice: ${practice.filter((q) => q.level === 2).length} candlestick, ${practice.filter((q) => q.level === 4).length} chart-pattern questions`)
}

// ─── Write ────────────────────────────────────────────────────────────────

/** Fewer digits in the file: prices at the pair's precision, indicators a little finer. */
function compact(ex) {
  const d = ex.digits
  const r = (v, k = d) => (v === null || v === undefined ? v : Number(v.toFixed(k)))
  ex.bars = ex.bars.map(([t, o, h, l, c]) => [t, r(o), r(h), r(l), r(c)])
  if (ex.lines) for (const l of ex.lines) l.values = l.values.map((v) => r(v, d + 1))
  if (ex.sub?.kind === "rsi") ex.sub.values = ex.sub.values.map((v) => r(v, 2))
  if (ex.sub?.kind === "macd") for (const k of ["line", "signal", "hist"]) ex.sub[k] = ex.sub[k].map((v) => r(v, d + 1))
  return ex
}
for (const ex of Object.values(examples)) compact(ex)
for (const q of practice) compact(q.chart)
writeFileSync(OUT, JSON.stringify({ examples, practice }))
const own = Object.values(examples).filter((e) => e.fromHandout).length
note(`wrote ${Object.keys(examples).length} examples (${own} the handouts' own) and ${practice.length} practice charts`)
process.stdout.write(report.join("\n") + "\n")
