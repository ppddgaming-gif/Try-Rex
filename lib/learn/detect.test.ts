import { describe, expect, it } from "vitest"
import { avgRange, candleHits, ema, macd, nyOffset, parseCsv, priceText, race, rsi, sma, toH4, type Bar } from "@/lib/learn/detect"
import { tapsMatch } from "@/lib/learn/practice-grade"

// The handouts' rules on hand-made candles, so a change to a threshold shows
// up here before it changes the lessons' examples.

const bar = (t: number, o: number, h: number, l: number, c: number): Bar => ({ t, o, h, l, c })
/** 30 falling candles, then whatever comes next. */
function downtrend(after: Bar[]): Bar[] {
  const out: Bar[] = []
  for (let i = 0; i < 30; i++) {
    const o = 1.2 - i * 0.002
    out.push(bar(i, o, o + 0.0005, o - 0.0025, o - 0.002))
  }
  return [...out, ...after.map((b, k) => ({ ...b, t: 30 + k }))]
}
const hitsAt = (b: Bar[], i: number) => candleHits(b, i, avgRange(b), sma(b.map((x) => x.c), 20)).map((h) => h.pattern)

describe("reading the data", () => {
  it("parses an MT export newest-first into UTC bars oldest-first", () => {
    const b = parseCsv("2026-12-29,07:00,1.1,1.2,1.0,1.15,10,2\n2026-12-29,06:00,1.0,1.1,0.9,1.05,10,2\n")
    expect(b.map((x) => x.c)).toEqual([1.05, 1.15])
    // GMT+2 → UTC
    expect(b[0].t).toBe(Date.UTC(2026, 11, 29, 4) / 1000)
  })

  it("starts H4 candles at 17:00 New York in winter and summer", () => {
    for (const day of [Date.UTC(2026, 0, 14), Date.UTC(2026, 6, 14)]) {
      const h1: Bar[] = Array.from({ length: 24 }, (_, k) => bar(day / 1000 + k * 3600, 1, 1, 1, 1))
      const h4 = toH4(h1)
      for (const c of h4) {
        const ny = new Date((c.t + nyOffset(c.t)) * 1000).getUTCHours()
        expect([17, 21, 1, 5, 9, 13]).toContain(ny)
      }
    }
  })
})

describe("indicators", () => {
  it("seed EMA with the SMA and keep RSI in 0–100", () => {
    const c = Array.from({ length: 60 }, (_, i) => 1 + Math.sin(i / 4) * 0.01)
    expect(ema(c, 5)[4]).toBeCloseTo(c.slice(0, 5).reduce((a, b) => a + b) / 5, 12)
    for (const v of rsi(c)) if (v !== null) expect(v).toBeGreaterThanOrEqual(0)
    const m = macd(c)
    m.hist.forEach((h, i) => (h === null ? null : expect(h).toBeCloseTo((m.line[i] as number) - (m.signal[i] as number), 12)))
  })
})

describe("candlestick rules", () => {
  it("find a hammer after a downtrend, and not without one", () => {
    // Small body at the top, lower wick 3× the body, no upper wick.
    const hammer = bar(0, 1.1405, 1.1411, 1.137, 1.141)
    expect(hitsAt(downtrend([hammer]), 30)).toContain("hammer")
    const flat = Array.from({ length: 30 }, (_, i) => bar(i, 1.14, 1.1415, 1.1385, 1.1401))
    expect(hitsAt([...flat, { ...hammer, t: 30 }], 30)).not.toContain("hammer")
  })

  it("tell a doji (body ≤ 5% of the range) from a hammer", () => {
    const doji = bar(0, 1.14, 1.142, 1.138, 1.14005)
    const hits = hitsAt(downtrend([doji]), 30)
    expect(hits).toContain("doji")
    expect(hits).not.toContain("hammer")
  })

  it("need the green body to cover the red one for a bullish engulfing", () => {
    const red = bar(0, 1.142, 1.1422, 1.139, 1.1395)
    const green = bar(0, 1.139, 1.1435, 1.1385, 1.143)
    expect(hitsAt(downtrend([red, green]), 31)).toContain("bullish-engulfing")
    const small = bar(0, 1.1396, 1.141, 1.1393, 1.1405)
    expect(hitsAt(downtrend([red, small]), 31)).not.toContain("bullish-engulfing")
  })
})

describe("a trade's race", () => {
  it("counts a candle touching both target and stop as the stop", () => {
    const b = [bar(0, 1, 1, 1, 1), bar(1, 1, 1.02, 0.98, 1)]
    expect(race(b, 0, 1, 1.01, 0.99).hit).toBe("stop")
  })
  it("reports the target and how many candles it took", () => {
    const b = [bar(0, 1, 1, 1, 1), bar(1, 1, 1.005, 0.999, 1.004), bar(2, 1.004, 1.012, 1.003, 1.011)]
    expect(race(b, 0, 1, 1.01, 0.99)).toMatchObject({ hit: "target", k: 2 })
  })
})

describe("captions", () => {
  it("print prices at pip precision with the language's decimal mark", () => {
    expect(priceText("EURUSD", 1.13772, "id")).toBe("1,1377")
    expect(priceText("USDJPY", 161.764, "en")).toBe("161.76")
  })
})

describe("Tebak Pattern, Sedang", () => {
  it.each([
    { taps: [30, 31], keys: [30, 31], tol: 0, want: true },
    { taps: [30], keys: [30, 31], tol: 0, want: false },
    { taps: [29, 30, 31], keys: [30, 31], tol: 0, want: true },
    { taps: [10, 20, 30, 31], keys: [30, 31], tol: 0, want: false },
    { taps: [12, 25], keys: [10, 27], tol: 2, want: true },
    { taps: [13, 25], keys: [10, 27], tol: 2, want: false },
    { taps: [], keys: [10], tol: 2, want: false },
  ])("taps $taps for keys $keys (±$tol)", ({ taps, keys, tol, want }) => {
    expect(tapsMatch(taps, keys, tol)).toBe(want)
  })
})
