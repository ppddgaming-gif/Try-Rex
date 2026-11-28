// The level shown beside the XP bar, derived from the XP alone. No component
// holds a literal statistic.

/** XP needed to go from `level` to `level + 1`. */
export const xpToNextLevel = (level: number) => 100 * level

/**
 * Level 1 at 0 XP; each level needs 100 × level more to reach the next
 * (L1→2: 100, L2→3: 200, …). `into` and `needed` drive the XP bar.
 */
export function levelFromXp(xp: number) {
  let level = 1
  let remaining = Math.max(0, Math.floor(xp))
  while (remaining >= xpToNextLevel(level)) {
    remaining -= xpToNextLevel(level)
    level++
  }
  return { level, into: remaining, needed: xpToNextLevel(level) }
}
