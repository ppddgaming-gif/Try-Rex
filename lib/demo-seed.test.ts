import { describe, expect, it } from "vitest"
import { DEMO_SEED, demoAttempts } from "./demo-seed"
import { challenges, scoreFor } from "./mock-data"

const NOW = new Date("2026-12-21T10:00:00Z")
const seed = demoAttempts(NOW)

describe("demoAttempts", () => {
  it("makes the planned number of answers", () => {
    expect(seed).toHaveLength(DEMO_SEED.DAYS * DEMO_SEED.ANSWERS_PER_DAY)
  })

  it("grades every answer with the game's own scoreFor", () => {
    for (const a of seed) {
      const challenge = challenges.find((c) => c.id === a.scenarioId)!
      expect(scoreFor(challenge, a.decision)).toMatchObject({ correct: a.correct, xp: a.xpEarned })
      expect([challenge.pair, challenge.timeframe, challenge.difficulty]).toEqual([a.pair, a.timeframe, a.difficulty])
    }
  })

  it("gets one in WRONG_EVERY wrong, with no XP for those", () => {
    const wrong = seed.filter((a) => !a.correct)
    expect(wrong).toHaveLength(Math.floor(seed.length / DEMO_SEED.WRONG_EVERY))
    expect(wrong.every((a) => a.xpEarned === 0)).toBe(true)
  })

  it("lies in the past, over DAYS separate days ending today", () => {
    expect(seed.every((a) => new Date(a.createdAt) <= NOW)).toBe(true)
    expect(new Set(seed.map((a) => a.createdAt.slice(0, 10))).size).toBe(DEMO_SEED.DAYS)
    expect(seed.at(-1)!.createdAt.slice(0, 10)).toBe("2026-12-21")
  })

  it("never repeats a (scenario, time) pair, which the table keeps unique", () => {
    expect(new Set(seed.map((a) => `${a.scenarioId}@${a.createdAt}`)).size).toBe(seed.length)
  })

  it("is the same every time for the same clock", () => {
    expect(demoAttempts(NOW)).toEqual(seed)
  })
})
