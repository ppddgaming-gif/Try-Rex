import type { Point } from "@/lib/live/drawings"
import { timeToIndex } from "@/lib/live/time"

// The measure tool's numbers: how far price moved between two points on the
// chart, in pips, candles, time and percent. Facts only; the chart turns them
// into a label through the message catalogues. Pure and client-safe.

export type Measurement = {
  /** Signed: positive when price at `b` is above price at `a`. */
  pips: number
  /** Whole candles between the two points. A weekend gap counts as the one candle it really is. */
  candles: number
  /** Clock time between the two points, weekends included. Never negative. */
  seconds: number
  /** Signed move as a percentage of the price at `a`. */
  percent: number
  /** Price at `b` is at or above price at `a`. Picks the colour, green or red. */
  up: boolean
}

/**
 * From `a` (where the drag started) to `b` (where it is now). `times` are the
 * chart's candle open times, `step` its timeframe in seconds, `pipSize` the
 * pair's pip (instrument(pair).pipSize).
 */
export function measure(
  a: Point,
  b: Point,
  { pipSize, step, times }: { pipSize: number; step: number; times: readonly number[] },
): Measurement {
  const move = b.p - a.p
  // Candle positions, not clock time: a weekend gap is one candle, not 196.
  const span = Math.abs(timeToIndex(times, step, b.t) - timeToIndex(times, step, a.t))
  return {
    pips: move / pipSize,
    candles: Math.round(span),
    seconds: Math.abs(b.t - a.t),
    percent: (move / a.p) * 100,
    up: move >= 0,
  }
}
