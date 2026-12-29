// Schematic shapes for every pattern, setup, signal and level in Belajar 101:
// the handouts' "gambar bentuk", redrawn as data in the TRY-REX theme. These
// are drawings, labelled "Bentuk skematik" wherever they show; real prices
// only ever come from lib/learn/examples.json. Coordinates: x in slots, y
// from 0 (bottom) to 100 (top).

type P = [number, number]
type C = [number, number, number, number]

export type Sketch = {
  /** Slots across. */
  n: number
  /** Grey candles first (the trend before), then the pattern's own. */
  grey?: C[]
  candles?: C[]
  /** A price line through these points. */
  path?: P[]
  lines?: { pts: P[]; kind: "pattern" | "swing" | "target" | "level" | "muted"; label?: string }[]
  marks?: { x: number; y: number; kind: "ring" | "up" | "down"; label?: string }[]
  boxes?: { x1: number; x2: number; y1: number; y2: number; kind: "demand" | "supply" }[]
  /** EMA 20 and EMA 50 drawn from the path (smoothed), for the EMA setups. */
  ema?: boolean
  /** An indicator panel: RSI drawn from points, MACD computed from the path. */
  rsi?: { pts: P[]; guides: number[]; lines?: P[][] }
  macd?: { mark?: number; lines?: P[][] }
}

const DOWN: C[] = [
  [82, 84, 74, 76],
  [76, 78, 66, 68],
  [68, 70, 58, 60],
]
const UP: C[] = [
  [40, 48, 38, 46],
  [46, 56, 44, 54],
  [54, 64, 52, 62],
]
const FLAT: C[] = [
  [48, 54, 46, 52],
  [52, 55, 47, 49],
  [49, 53, 46, 51],
]
const flip = (pts: P[]): P[] => pts.map(([x, y]) => [x, 100 - y])
const flipC = (cs: C[]): C[] => cs.map(([o, h, l, c]) => [100 - o, 100 - l, 100 - h, 100 - c])
const mirror = (s: Sketch): Sketch => ({
  ...s,
  grey: s.grey && flipC(s.grey),
  candles: s.candles && flipC(s.candles),
  path: s.path && flip(s.path),
  lines: s.lines?.map((l) => ({ ...l, pts: flip(l.pts) })),
  marks: s.marks?.map((m) => ({ ...m, y: 100 - m.y, kind: m.kind === "up" ? "down" : m.kind === "down" ? "up" : m.kind })),
  boxes: s.boxes?.map((b) => ({ ...b, y1: 100 - b.y2, y2: 100 - b.y1, kind: b.kind === "demand" ? "supply" : "demand" })),
  rsi: s.rsi && { ...s.rsi, pts: flip(s.rsi.pts), guides: s.rsi.guides.map((g) => 100 - g), lines: s.rsi.lines?.map(flip) },
  macd: s.macd && { ...s.macd, lines: s.macd.lines?.map(flip) },
})
const candle = (grey: C[], candles: C[]): Sketch => ({ n: grey.length + candles.length + 1, grey, candles })

// ─── Candlestick patterns ───────────────────────────────────────────────

const CANDLES: Record<string, Sketch> = {
  hammer: candle(DOWN, [[47, 51, 25, 50]]),
  "inverted-hammer": candle(DOWN, [[47, 74, 46, 50]]),
  "hanging-man": candle(UP, [[73, 74, 48, 70]]),
  "shooting-star": candle(UP, [[72, 95, 68, 69]]),
  doji: candle(DOWN, [[50, 62, 38, 50.5]]),
  "dragonfly-doji": candle(DOWN, [[50, 50.8, 28, 50.3]]),
  "gravestone-doji": candle(UP, [[70, 92, 69.3, 69.7]]),
  marubozu: candle(FLAT, [[40, 75.5, 39.5, 75]]),
  "bullish-engulfing": candle(DOWN, [[52, 53, 44, 46], [44, 58, 43, 57]]),
  "bearish-engulfing": candle(UP, [[66, 72, 65, 71], [72, 73, 60, 61]]),
  "bullish-harami": candle(DOWN, [[64, 65, 40, 42], [46, 52, 45, 51]]),
  "bearish-harami": candle(UP, [[56, 80, 55, 78], [74, 75, 68, 69]]),
  "tweezer-bottom": candle(DOWN, [[52, 53, 40, 43], [43, 52, 40.2, 50]]),
  "tweezer-top": candle(UP, [[70, 82, 69, 80], [80, 82.2, 71, 72]]),
  "morning-star": candle(DOWN, [[62, 63, 44, 45], [44, 46, 40, 43], [45, 62, 44, 60]]),
  "evening-star": candle(UP, [[58, 76, 57, 75], [76, 80, 75, 77], [75, 76, 58, 60]]),
  "three-white-soldiers": candle(DOWN, [[40, 52, 39, 51], [49, 63, 48, 62], [60, 74, 59, 73]]),
  "three-black-crows": candle(UP, [[75, 76, 63, 64], [66, 67, 53, 54], [56, 57, 43, 44]]),
}

// ─── Chart patterns ──────────────────────────────────────────────────────

const doubleTop: Sketch = {
  n: 36,
  path: [[0, 20], [8, 70], [13, 50], [19, 71], [25, 45], [28, 40], [34, 27]],
  lines: [
    { pts: [[8, 50], [26, 50]], kind: "pattern" },
    { pts: [[25, 29], [35, 29]], kind: "target", label: "Target" },
  ],
  marks: [
    { x: 8, y: 70, kind: "ring" },
    { x: 19, y: 71, kind: "ring" },
    { x: 24.5, y: 47, kind: "down" },
  ],
}
const hs: Sketch = {
  n: 40,
  path: [[0, 25], [6, 62], [10, 46], [16, 80], [22, 47], [27, 63], [32, 44], [35, 36], [39, 18]],
  lines: [
    { pts: [[10, 46], [33, 47.3]], kind: "pattern" },
    { pts: [[32, 14], [40, 14]], kind: "target", label: "Target" },
  ],
  marks: [
    { x: 6, y: 62, kind: "ring", label: "B" },
    { x: 16, y: 80, kind: "ring", label: "K" },
    { x: 27, y: 63, kind: "ring", label: "B" },
    { x: 32, y: 46, kind: "down" },
  ],
}
const risingWedge: Sketch = {
  n: 36,
  path: [[0, 22], [5, 55], [9, 38], [14, 65], [18, 50], [23, 71], [26, 60], [29, 49], [34, 30]],
  lines: [
    { pts: [[0, 22], [28, 60]], kind: "pattern" },
    { pts: [[5, 55], [27, 74]], kind: "pattern" },
    { pts: [[28, 26], [36, 26]], kind: "target", label: "Target" },
  ],
  marks: [{ x: 28.5, y: 52, kind: "down" }],
}
const bullFlag: Sketch = {
  n: 32,
  path: [[0, 18], [6, 70], [9, 62], [11, 67], [14, 58], [16, 62], [19, 55], [22, 72], [28, 90]],
  lines: [
    { pts: [[6, 70], [21, 61]], kind: "pattern" },
    { pts: [[9, 62], [20, 54]], kind: "pattern" },
    { pts: [[0, 18], [6, 70]], kind: "muted" },
    { pts: [[21, 95], [30, 95]], kind: "target", label: "Target" },
  ],
  marks: [{ x: 21.5, y: 66, kind: "up" }],
}
const ascTriangle: Sketch = {
  n: 36,
  path: [[0, 20], [6, 70], [11, 40], [16, 70], [20, 52], [25, 70], [28, 61], [31, 78], [35, 92]],
  lines: [
    { pts: [[6, 70], [30, 70]], kind: "pattern" },
    { pts: [[11, 40], [29, 64]], kind: "pattern" },
    { pts: [[30, 98], [36, 98]], kind: "target", label: "Target" },
  ],
  marks: [{ x: 30.5, y: 74, kind: "up" }],
}
const symTriangle: Sketch = {
  n: 34,
  path: [[0, 50], [4, 85], [9, 25], [14, 75], [18, 38], [22, 66], [25, 48], [28, 70], [32, 88]],
  lines: [
    { pts: [[4, 85], [27, 62]], kind: "pattern" },
    { pts: [[9, 25], [27, 51]], kind: "pattern" },
    { pts: [[27, 96], [34, 96]], kind: "target", label: "Target" },
  ],
  marks: [{ x: 27.5, y: 66, kind: "up" }],
}
const rectangle: Sketch = {
  n: 36,
  path: [[0, 30], [4, 70], [9, 40], [14, 70], [19, 40], [24, 70], [27, 55], [30, 76], [35, 92]],
  lines: [
    { pts: [[4, 70], [30, 70]], kind: "pattern" },
    { pts: [[9, 40], [30, 40]], kind: "pattern" },
    { pts: [[29, 98], [36, 98]], kind: "target", label: "Target" },
  ],
  marks: [{ x: 29.5, y: 73, kind: "up" }],
}

const PATTERNS: Record<string, Sketch> = {
  "double-top": doubleTop,
  "double-bottom": mirror(doubleTop),
  "head-and-shoulders": hs,
  "inverse-head-and-shoulders": mirror(hs),
  "rising-wedge": risingWedge,
  "falling-wedge": mirror(risingWedge),
  "bull-flag": bullFlag,
  "bear-flag": mirror(bullFlag),
  "ascending-triangle": ascTriangle,
  "descending-triangle": mirror(ascTriangle),
  "symmetrical-triangle": symTriangle,
  rectangle,
}

// ─── EMA 20 / 50 setups ──────────────────────────────────────────────────

const emaCrossUp: Sketch = { n: 34, path: [[0, 78], [10, 42], [15, 36], [22, 56], [33, 76]], ema: true, marks: [{ x: 23, y: 52, kind: "up" }] }
const emaPb20: Sketch = { n: 30, path: [[0, 18], [9, 50], [11, 54], [14, 47], [17, 60], [29, 84]], ema: true, marks: [{ x: 14, y: 43, kind: "up" }] }
const emaPb50: Sketch = { n: 32, path: [[0, 14], [11, 62], [16, 41], [20, 58], [31, 84]], ema: true, marks: [{ x: 16, y: 36, kind: "up" }] }

const EMA: Record<string, Sketch> = {
  "cross-up": emaCrossUp,
  "cross-down": mirror(emaCrossUp),
  "pb20-up": emaPb20,
  "pb20-down": mirror(emaPb20),
  "pb50-up": emaPb50,
  "pb50-down": mirror(emaPb50),
}

// ─── RSI signals ─────────────────────────────────────────────────────────

const g = [30, 50, 70]
const rsiExit30: Sketch = { n: 28, path: [[0, 80], [10, 40], [14, 30], [18, 38], [27, 55]], rsi: { pts: [[0, 50], [10, 24], [14, 18], [17, 33], [27, 56]], guides: g }, marks: [{ x: 17, y: 34, kind: "up" }] }
const rsiX50: Sketch = { n: 28, path: [[0, 52], [10, 34], [16, 46], [27, 66]], rsi: { pts: [[0, 46], [10, 34], [16, 53], [27, 63]], guides: g }, marks: [{ x: 15, y: 42, kind: "up" }] }
const rsiPb: Sketch = { n: 28, path: [[0, 18], [10, 56], [14, 48], [18, 60], [27, 82]], ema: true, rsi: { pts: [[0, 55], [10, 66], [14, 40], [17, 48], [27, 63]], guides: [35, 45, 70] }, marks: [{ x: 17, y: 52, kind: "up" }] }
const rsiFs: Sketch = { n: 30, path: [[0, 80], [8, 40], [12, 55], [16, 45], [21, 62], [29, 76]], rsi: { pts: [[0, 42], [8, 22], [12, 46], [16, 36], [21, 50], [29, 60]], guides: g }, marks: [{ x: 20, y: 58, kind: "up" }] }
const rsiDiv: Sketch = {
  n: 30,
  path: [[0, 82], [8, 42], [12, 56], [18, 36], [22, 50], [29, 62]],
  lines: [{ pts: [[8, 42], [18, 36]], kind: "swing" }],
  rsi: { pts: [[0, 52], [8, 22], [12, 46], [18, 33], [22, 48], [29, 57]], guides: g, lines: [[[8, 22], [18, 33]]] },
  marks: [{ x: 22, y: 46, kind: "up" }],
}

const RSI: Record<string, Sketch> = {
  exit30: rsiExit30,
  exit70: mirror(rsiExit30),
  "x50-up": rsiX50,
  "x50-down": mirror(rsiX50),
  "pb-up": rsiPb,
  "pb-down": mirror(rsiPb),
  "fs-up": rsiFs,
  "fs-down": mirror(rsiFs),
  "div-bull": rsiDiv,
  "div-bear": mirror(rsiDiv),
}

// ─── MACD signals: the panel is computed from the path ──────────────────

const macdCross: Sketch = { n: 30, path: [[0, 72], [10, 36], [14, 31], [21, 52], [29, 66]], macd: {}, marks: [{ x: 15.5, y: 30, kind: "up" }] }
const macdZero: Sketch = { n: 30, path: [[0, 72], [9, 34], [13, 30], [21, 56], [29, 74]], macd: {}, marks: [{ x: 19, y: 48, kind: "up" }] }
const macdHist: Sketch = { n: 30, path: [[0, 76], [9, 44], [12, 38], [15, 36], [22, 50], [29, 60]], macd: {}, marks: [{ x: 13, y: 34, kind: "up" }] }
const macdDiv: Sketch = {
  n: 32,
  path: [[0, 84], [9, 42], [13, 56], [20, 36], [24, 50], [31, 62]],
  lines: [{ pts: [[9, 42], [20, 36]], kind: "swing" }],
  macd: {},
  marks: [{ x: 24, y: 47, kind: "up" }],
}

const MACD: Record<string, Sketch> = {
  "cross-up": macdCross,
  "cross-down": mirror(macdCross),
  "zero-up": macdZero,
  "zero-down": mirror(macdZero),
  "hist-neg": macdHist,
  "hist-pos": mirror(macdHist),
  "div-bull": macdDiv,
  "div-bear": mirror(macdDiv),
}

// ─── Fibonacci ───────────────────────────────────────────────────────────

const RETRACE = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1]
function retrace(level: number): Sketch {
  const A = 18
  const B = 82
  const ab = B - A
  const low = B - level * ab
  return {
    n: 34,
    path: [[0, A], [14, B], [21, low], [33, 92]],
    lines: [
      { pts: [[0, A], [14, B]], kind: "swing" },
      ...RETRACE.map((lv) => ({ pts: [[14, B - lv * ab], [34, B - lv * ab]] as P[], kind: lv === level ? ("level" as const) : ("muted" as const), label: lv === level ? `${(lv * 100).toFixed(1).replace(/\.0$/, "")}%` : undefined })),
    ],
    marks: [
      { x: 0, y: A, kind: "ring", label: "A" },
      { x: 14, y: B, kind: "ring", label: "B" },
    ],
  }
}
function extend(level: number): Sketch {
  const A = 10
  const B = 38
  const ab = B - A
  const C = B - 0.5 * ab
  const T = A + level * ab
  return {
    n: 34,
    path: [[0, A], [10, B], [15, C], [27, T], [33, T - 6]],
    lines: [
      { pts: [[0, A], [10, B]], kind: "swing" },
      { pts: [[10, B], [34, B]], kind: "muted", label: "100%" },
      { pts: [[10, T], [34, T]], kind: "level", label: `${(level * 100).toFixed(1)}%` },
    ],
    marks: [
      { x: 0, y: A, kind: "ring", label: "A" },
      { x: 10, y: B, kind: "ring", label: "B" },
      { x: 15, y: C, kind: "ring", label: "C" },
    ],
  }
}

const FIB: Record<string, Sketch> = {
  "236": retrace(0.236),
  "382": retrace(0.382),
  "500": retrace(0.5),
  "618": retrace(0.618),
  "786": retrace(0.786),
  "1272": extend(1.272),
  "1618": extend(1.618),
  "2618": extend(2.618),
}

// ─── Supply and demand ───────────────────────────────────────────────────

const dbr: Sketch = {
  n: 40,
  path: [[0, 80], [8, 41], [9, 38], [11, 41], [13, 39], [18, 76], [24, 86], [30, 58], [33, 43], [39, 72]],
  boxes: [{ x1: 8, x2: 40, y1: 37, y2: 42, kind: "demand" }],
  marks: [{ x: 33, y: 38, kind: "up" }],
}
const rbr: Sketch = {
  n: 40,
  path: [[0, 18], [8, 55], [10, 57], [12, 55], [17, 84], [25, 90], [31, 62], [34, 57], [39, 80]],
  boxes: [{ x1: 8, x2: 40, y1: 54, y2: 58, kind: "demand" }],
  marks: [{ x: 34, y: 52, kind: "up" }],
}
const flipDS: Sketch = {
  n: 46,
  path: [[0, 72], [6, 41], [8, 40], [10, 43], [14, 70], [20, 58], [26, 30], [32, 20], [38, 40], [41, 41], [45, 24]],
  boxes: [{ x1: 6, x2: 46, y1: 38, y2: 44, kind: "supply" }],
  marks: [{ x: 40, y: 46, kind: "down" }],
}

const SD: Record<string, Sketch> = {
  dbr,
  rbr,
  rbd: mirror(dbr),
  dbd: mirror(rbr),
  "flip-ds": flipDS,
  "flip-sd": mirror(flipDS),
}

export const SKETCHES: Record<string, Sketch> = {
  ...Object.fromEntries(Object.entries(CANDLES).map(([k, v]) => [`cs-${k}`, v])),
  ...Object.fromEntries(Object.entries(PATTERNS).map(([k, v]) => [`cp-${k}`, v])),
  ...Object.fromEntries(Object.entries(EMA).map(([k, v]) => [`ema-${k}`, v])),
  ...Object.fromEntries(Object.entries(RSI).map(([k, v]) => [`rsi-${k}`, v])),
  ...Object.fromEntries(Object.entries(MACD).map(([k, v]) => [`macd-${k}`, v])),
  ...Object.fromEntries(Object.entries(FIB).map(([k, v]) => [`fib-${k}`, v])),
  ...Object.fromEntries(Object.entries(SD).map(([k, v]) => [`sd-${k}`, v])),
}
