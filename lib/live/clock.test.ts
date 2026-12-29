import { describe, expect, it } from "vitest"
import { dataTime, fromMarket, marketOffset, mondayOf, realAt, realTime, toMarket } from "@/lib/live/clock"
import { WEEK } from "@/lib/live/config"
import { emptyPast, mergeChart, rollPast, type ChartPart } from "@/lib/live/history"
import { weekPosition } from "@/lib/live/time"
import { dayTime } from "@/lib/timezone"

// The market clock follows EU summer time from 28 March 2027. Everything
// before that stays on +2, so trades booked earlier keep their times.

const s = (iso: string) => Date.parse(iso) / 1000
const H = 3600
/** The market week is open Monday 00:00 to Saturday 00:00 market time. */
const marketOpen = (real: number) => weekPosition(toMarket(real)) < 5 * 86_400
const OFF = 600

describe("the market's UTC offset", () => {
  it.each([
    ["2026-07-15T12:00:00Z", 2],
    ["2027-01-06T08:00:00Z", 2],
    ["2027-03-28T00:59:59Z", 2],
    ["2027-03-28T01:00:00Z", 3],
    ["2027-07-07T10:00:00Z", 3],
    ["2027-10-31T00:59:59Z", 3],
    ["2027-10-31T01:00:00Z", 2],
    ["2028-01-12T08:00:00Z", 2],
    ["2028-03-26T01:00:00Z", 3],
    ["2028-07-12T10:00:00Z", 3],
  ])("at %s is +%i", (iso, hours) => {
    expect(marketOffset(s(iso))).toBe(hours * H)
  })

  it("opens London at 08:00 London time, winter and summer", () => {
    // 10:00 on the market clock, a Wednesday in January and in July 2027.
    expect(dayTime(fromMarket(s("2027-01-06T10:00:00Z")), "Europe/London", "en")).toBe("Wed 08:00")
    expect(dayTime(fromMarket(s("2027-07-07T10:00:00Z")), "Europe/London", "en")).toBe("Wed 08:00")
    // Before the switch date the clock stays on +2: July 2026 is still 09:00 in London.
    expect(dayTime(fromMarket(s("2026-07-08T10:00:00Z")), "Europe/London", "en")).toBe("Wed 09:00")
  })

  it("opens the week on Sunday 22:00 UTC in winter and 21:00 UTC in summer", () => {
    expect(fromMarket(s("2027-01-11T00:00:00Z"))).toBe(s("2027-01-10T22:00:00Z"))
    expect(fromMarket(s("2027-07-12T00:00:00Z"))).toBe(s("2027-07-11T21:00:00Z"))
  })
})

describe("round trips", () => {
  it.each([
    ["spring", "2027-03-24T00:00:00Z"],
    ["autumn", "2027-10-27T00:00:00Z"],
    ["before summer time applies", "2026-10-21T00:00:00Z"],
  ])("realTime(dataTime(x)) === x while the market is open, %s", (_, from) => {
    let checked = 0
    for (let real = s(from); real < s(from) + 9 * 86_400; real += 900) {
      if (!marketOpen(real)) continue
      expect(realTime(dataTime(real, OFF), OFF)).toBe(real)
      expect(fromMarket(toMarket(real))).toBe(real)
      checked++
    }
    expect(checked).toBeGreaterThan(400)
  })

  it("lets a switch only skip or repeat a closed Sunday hour of data time", () => {
    for (const [fri, mon] of [
      ["2027-03-26T20:00:00Z", "2027-03-29T08:00:00Z"],
      ["2027-10-29T20:00:00Z", "2027-11-01T08:00:00Z"],
    ]) {
      // Friday and Monday keep their market hours on both sides of the switch.
      expect(weekPosition(dataTime(s(fri), OFF)) % 86_400).toBe((s(fri) % 86_400) + marketOffset(s(fri)))
      expect(weekPosition(dataTime(s(mon), OFF)) % 86_400).toBe((s(mon) % 86_400) + marketOffset(s(mon)))
      // The weekend's data-time length changes by the hour, never the weekdays.
      const span = dataTime(s(mon), OFF) - dataTime(s(fri), OFF)
      expect(Math.abs(span - (s(mon) - s(fri)))).toBe(H)
      expect(mondayOf(dataTime(s(mon), OFF)) - mondayOf(dataTime(s(fri), OFF))).toBe(WEEK)
    }
  })
})

describe("the browser across a switch", () => {
  // "Now" on Monday 29 March 2027 10:00 UTC (summer, +3); a candle at Friday 15:00 market time (winter, +2).
  const anchor = s("2027-03-29T10:00:00Z")
  const friday = s("2027-03-26T15:00:00Z") // market time
  const rel = friday - toMarket(anchor)

  it("labels older candles through the market clock, not anchor + rel", () => {
    expect(realAt(anchor, rel)).toBe(s("2027-03-26T13:00:00Z"))
    expect(dayTime(realAt(anchor, rel), "Asia/Jakarta", "id")).toBe("Jum 20:00")
    expect(dayTime(anchor + rel, "Asia/Jakarta", "id")).toBe("Jum 19:00") // the hour this avoids
  })

  it("keeps the candles of a poll before the switch when the next poll comes after it", () => {
    const bar = (t: number, c: number) => ({ t, o: c, h: c + 1, l: c - 1, c })
    const series = (n: number) => ({ ema20: Array(n).fill(null), ema50: Array(n).fill(null), rsi14: Array(n).fill(null), macd: Array(n).fill(null), macdSignal: Array(n).fill(null) })
    // Friday's last three M15 candles (market 23:15, 23:30, 23:45), polled at Friday 22:00 UTC...
    const fridayClose = s("2027-03-26T23:15:00Z")
    const before = s("2027-03-26T22:00:00Z")
    const prev: ChartPart = {
      anchor: before,
      candles: [0, 1, 2].map((i) => bar(fridayClose + i * 900 - toMarket(before), 10 + i)),
      indicators: series(3),
    }
    // ...and again on Monday 00:30 UTC, after the switch, with Monday's first candle added.
    const after = s("2027-03-29T00:30:00Z")
    const monday = s("2027-03-29T00:00:00Z")
    const next: ChartPart = {
      anchor: after,
      candles: [...[1, 2].map((i) => bar(fridayClose + i * 900 - toMarket(after), 10 + i)), bar(monday - toMarket(after), 20)],
      indicators: series(3),
    }
    const past = rollPast(emptyPast("EURUSD|M15"), "EURUSD|M15", prev, next)
    expect(past.gen).toBe(0) // no restart: same candles, same market times
    expect(past.bars.map((b) => b.T)).toEqual([fridayClose])
    const merged = mergeChart(past, next)
    expect(merged.candles.map((c) => c.c)).toEqual([10, 11, 12, 20])
    expect(merged.candles[0].t).toBe(fridayClose - toMarket(after))
  })
})
