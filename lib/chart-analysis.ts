import type { RawCandle } from "@/lib/game-data"
import type { Zone } from "@/lib/chart-geometry"

/**
 * Support/resistance and trend reads for the Belajar 101 charts
 * (lib/learn/charts.ts), ported from Game-data-main/src/utils/*. Pure and
 * deterministic: no Math.random(), no clock, so they can run at module load
 * without hydration mismatches.
 */

type Level = { price: number; type: "resistance" | "support"; touches: number }

/** Their detectSupportResistance(): swing points, clustered, top 3 by touches. */
export function detectSupportResistance(candles: RawCandle[], sensitivity = 0.0015): Level[] {
  const swingHighs: RawCandle[] = []
  const swingLows: RawCandle[] = []

  for (let i = 2; i < candles.length - 2; i++) {
    const c = candles[i]
    if (c.h > candles[i - 1].h && c.h > candles[i - 2].h && c.h > candles[i + 1].h && c.h > candles[i + 2].h) {
      swingHighs.push(c)
    }
    if (c.l < candles[i - 1].l && c.l < candles[i - 2].l && c.l < candles[i + 1].l && c.l < candles[i + 2].l) {
      swingLows.push(c)
    }
  }

  const allLevels = [
    ...swingHighs.map((c) => ({ price: c.h, type: "resistance" as const })),
    ...swingLows.map((c) => ({ price: c.l, type: "support" as const })),
  ]

  const avgPrice = candles.reduce((s, c) => s + c.c, 0) / candles.length
  const threshold = avgPrice * sensitivity

  const clusters: Level[] = []
  const used = new Set<number>()

  allLevels.forEach((level, i) => {
    if (used.has(i)) return
    const cluster = [level]
    used.add(i)
    allLevels.forEach((other, j) => {
      if (!used.has(j) && Math.abs(level.price - other.price) < threshold) {
        cluster.push(other)
        used.add(j)
      }
    })
    clusters.push({
      price: cluster.reduce((s, l) => s + l.price, 0) / cluster.length,
      type: level.type,
      touches: cluster.length,
    })
  })

  return clusters.sort((a, b) => b.touches - a.touches).slice(0, 3)
}

/**
 * Detected levels become chart zones. A level is a line, so give it a band of
 * ±`padPct` of the window range to stay visible.
 */
export function zonesFromLevels(levels: Level[], candles: RawCandle[]): Zone[] {
  const hi = Math.max(...candles.map((c) => c.h))
  const lo = Math.min(...candles.map((c) => c.l))
  const pad = (hi - lo) * 0.008 || 0.0005

  // Keep the strongest of each side so a chart never shows two stacked bands.
  const strongest = (type: "resistance" | "support") =>
    levels.filter((l) => l.type === type).sort((a, b) => b.touches - a.touches)[0]

  const zones: Zone[] = []
  for (const type of ["resistance", "support"] as const) {
    const level = strongest(type)
    if (!level) continue
    zones.push({
      from: level.price - pad,
      to: level.price + pad,
      variant: type,
      label: type === "resistance" ? "RESISTANCE" : "SUPPORT",
    })
  }
  return zones
}

/** Their linear regression, kept for the trend read. */
function regression(points: { x: number; y: number }[]) {
  const n = points.length
  if (n < 2) return null
  const sumX = points.reduce((s, p) => s + p.x, 0)
  const sumY = points.reduce((s, p) => s + p.y, 0)
  const sumXY = points.reduce((s, p) => s + p.x * p.y, 0)
  const sumX2 = points.reduce((s, p) => s + p.x * p.x, 0)
  const denom = n * sumX2 - sumX * sumX
  if (denom === 0) return null
  const slope = (n * sumXY - sumX * sumY) / denom
  return { slope, intercept: (sumY - slope * sumX) / n }
}

/** Slope of closes across the window, in price units per candle. */
export function trendSlope(candles: RawCandle[]) {
  const reg = regression(candles.map((c, x) => ({ x, y: c.c })))
  return reg ? reg.slope : 0
}
