import { describe, expect, it } from "vitest"
import { measure } from "./measure"

const M15 = 900
// Four M15 candles, then the market closes for the weekend and opens again 49 hours later.
const WEEKEND = 49 * 3600
const times = [0, M15, 2 * M15, 3 * M15, 3 * M15 + WEEKEND, 4 * M15 + WEEKEND]
const EURUSD = { pipSize: 0.0001, step: M15, times }
const USDJPY = { pipSize: 0.01, step: M15, times }

describe("measure", () => {
  it.each([
    // name, from, to, instrument, pips, candles, seconds, percent, up
    ["EURUSD up 25 pips over 2 candles", { t: 0, p: 1.1 }, { t: 2 * M15, p: 1.1025 }, EURUSD, 25, 2, 2 * M15, 0.22727, true],
    ["EURUSD down 12.5 pips", { t: M15, p: 1.1 }, { t: 3 * M15, p: 1.09875 }, EURUSD, -12.5, 2, 2 * M15, -0.11364, false],
    ["USDJPY up 40 pips (pip is 0.01)", { t: 0, p: 150.0 }, { t: M15, p: 150.4 }, USDJPY, 40, 1, M15, 0.26667, true],
    ["no move, same candle", { t: M15, p: 1.1 }, { t: M15, p: 1.1 }, EURUSD, 0, 0, 0, 0, true],
    // Across the weekend: one more candle, but 49 hours more on the clock.
    ["across the weekend gap", { t: 3 * M15, p: 1.1 }, { t: 3 * M15 + WEEKEND, p: 1.101 }, EURUSD, 10, 1, WEEKEND, 0.09091, true],
    // Dragged right to left: price still reads from where the drag started.
    ["dragged backwards in time", { t: 2 * M15, p: 1.1 }, { t: 0, p: 1.1015 }, EURUSD, 15, 2, 2 * M15, 0.13636, true],
  ])("%s", (_name, a, b, inst, pips, candles, seconds, percent, up) => {
    const m = measure(a, b, inst)
    expect(m.pips).toBeCloseTo(pips, 6)
    expect(m.candles).toBe(candles)
    expect(m.seconds).toBe(seconds)
    expect(m.percent).toBeCloseTo(percent, 4)
    expect(m.up).toBe(up)
  })

  it("counts whole candles even when a point sits inside one", () => {
    // Points are snapped to the minute, so they can land mid-candle.
    expect(measure({ t: 300, p: 1.1 }, { t: 2 * M15 + 600, p: 1.1 }, EURUSD).candles).toBe(2)
  })
})
