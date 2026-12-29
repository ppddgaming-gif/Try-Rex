// Grading for Tebak Pattern, pure and client-safe. Practice only: nothing
// here is saved, scored or used to unlock anything.

export type Difficulty = "easy" | "medium" | "hard"
export type Decision = "buy" | "sell" | "wait"

/**
 * "Sedang": every candle that makes the pattern has a tap within `tol`
 * candles, and there are no more than one stray tap. Candlestick patterns
 * use tol 0 (the exact candles); chart patterns 2, since a swing point is
 * read by eye.
 */
export function tapsMatch(taps: number[], keys: number[], tol: number): boolean {
  const unique = [...new Set(taps)]
  if (unique.length === 0 || unique.length > keys.length + 1) return false
  return keys.every((k) => unique.some((t) => Math.abs(t - k) <= tol))
}

/** "Sulit": the decision is judged on what was visible (the facts), never on what happened after. */
export const decisionRight = (picked: Decision, answer: Decision) => picked === answer

/** The difficulty a request names, or "easy". */
export const parseDifficulty = (v: unknown): Difficulty => (v === "medium" || v === "hard" ? v : "easy")
export const parseDecision = (v: unknown): Decision | null => (v === "buy" || v === "sell" || v === "wait" ? v : null)
