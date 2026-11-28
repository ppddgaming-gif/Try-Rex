import { UNLOCK } from "@/lib/demo/config"
import type { LevelId } from "@/lib/learn/types"

export type Unlock = {
  /** Required exams on record, out of `needed`. */
  passed: number
  needed: number
  /** Each required level and whether its exam is on record, level 1 first. */
  levels: { level: LevelId; passed: boolean }[]
  /** The lowest required level not on record yet; null once unlocked. */
  next: LevelId | null
  unlocked: boolean
}

/**
 * Akun Latihan opens once the Belajar 101 exams of levels 1 to
 * UNLOCK.EXAM_LEVELS are all on record. `passes` are the levels the server
 * recorded for this player (learn_exam_passes); anything else is ignored.
 */
export function unlockFromPasses(passes: readonly number[]): Unlock {
  const needed = UNLOCK.EXAM_LEVELS
  const levels = Array.from({ length: needed }, (_, i) => {
    const level = (i + 1) as LevelId
    return { level, passed: passes.includes(level) }
  })
  const passed = levels.filter((l) => l.passed).length
  return {
    passed,
    needed,
    levels,
    next: levels.find((l) => !l.passed)?.level ?? null,
    unlocked: passed === needed,
  }
}
