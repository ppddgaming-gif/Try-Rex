/** The four skills from the build spec; the dashboard's meters come from lib/progress/skills.ts. */
export const COMPETENCIES = ["trend_reading", "entry_timing", "risk_management", "market_structure"] as const
export type CompetencyKey = (typeof COMPETENCIES)[number]

// Labels: progress.competencies.<key> in the message catalogues.

export type Progress = {
  /** Disiplin XP the server booked for the player's Akun Latihan trades (demo_trades.xp). */
  xp: number
}
