// Sample data for the demo account (lib/demo-account.ts): Trading Game answers
// spread over the last few days, so the dashboard has a level, XP, accuracy and
// a streak to show. Every answer is a real challenge graded by the game's own
// scoreFor(), so the XP and right/wrong follow the game's rules; only the choice
// of answers is made up, and the demo banner says the data is sample data.
import { challenges, scoreFor, type Decision } from "@/lib/mock-data"
import type { Attempt } from "@/lib/progress/types"

export const DEMO_SEED = {
  /** Days with answers, ending today. */
  DAYS: 4,
  ANSWERS_PER_DAY: 5,
  /** Every Nth answer is wrong, so the accuracy isn't a suspicious 100%. */
  WRONG_EVERY: 4,
  /** Minutes between answers on one day. */
  GAP_MINUTES: 6,
  /** Step through the challenge list, so the answers spread across pairs. */
  STRIDE: 7,
}

const DAY_MS = 24 * 60 * 60 * 1000
const DECISIONS: Decision[] = ["buy", "sell", "wait"]

export function demoAttempts(now: Date): Attempt[] {
  const { DAYS, ANSWERS_PER_DAY, WRONG_EVERY, GAP_MINUTES, STRIDE } = DEMO_SEED
  const attempts: Attempt[] = []
  for (let day = 0; day < DAYS; day++) {
    for (let i = 0; i < ANSWERS_PER_DAY; i++) {
      const n = day * ANSWERS_PER_DAY + i
      const challenge = challenges[(n * STRIDE) % challenges.length]
      const wrong = n % WRONG_EVERY === WRONG_EVERY - 1
      const decision = wrong ? DECISIONS.find((d) => d !== challenge.answer)! : challenge.answer
      const { correct, xp } = scoreFor(challenge, decision)
      const daysAgo = DAYS - 1 - day
      const minutesBefore = (ANSWERS_PER_DAY - i) * GAP_MINUTES
      attempts.push({
        scenarioId: challenge.id,
        pair: challenge.pair,
        timeframe: challenge.timeframe,
        difficulty: challenge.difficulty,
        decision,
        correct,
        xpEarned: xp,
        createdAt: new Date(now.getTime() - daysAgo * DAY_MS - minutesBefore * 60_000).toISOString(),
      })
    }
  }
  return attempts
}
